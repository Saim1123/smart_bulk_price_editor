import {
  ActionFunctionArgs,
  LoaderFunctionArgs,
  useActionData,
  useLoaderData,
  useNavigation,
  useSubmit,
} from "react-router";
import { useCallback, useEffect, useRef, useState } from "react";

import { ensureShop } from "app/lib/auth.server";
import { getShop } from "app/db/shop.server";
import { createOperation } from "app/db/operations.server";
import { getProducts } from "app/graphql/products";
import { useOperationStore } from "app/stores/operation.store";

import { OperationNameSection } from "app/components/operations/sections/operation_name_section";
import { PreviewSection } from "app/components/operations/sections/preview_section";
import { FieldEditorSection } from "app/components/operations/sections/field_editor_section";
import { ProductsScopeSection } from "app/components/operations/sections/products_scope_section";
import { ScheduleSection } from "app/components/operations/sections/schedule_section";
import { ConfirmationModal } from "app/components/confirmation_modal";
import {
  getScheduleDateTime,
  getScheduleDateTimeValue,
} from "app/utils/schedule_time";

const DEFAULT_OPERATION_VALUES = {
  operationName: "",
  fieldName: "price",
  priceValue: "",
  productStatus: "active",
  changeCompareAtPrice: "dontChange",
  compareAtPriceEditMethod: "decreaseByPercentage",
  compareAtPriceValue: "",
  addTagInput: "",
  removeTagInput: "",
  addTags: [],
  removeTags: [],
  scope: "allProducts",
  startTime: "now",
  scheduledDate: "",
  scheduledTime: "",
  revertTime: "false",
  revertDate: "",
  revertClockTime: "",
  editMethod: "decreaseByPercentage",
} satisfies ReturnType<typeof getOperationValues> & {
  addTagInput: string;
  removeTagInput: string;
};

type ScheduleValidationErrors = {
  scheduledDate?: string;
  scheduledTime?: string;
  revertDate?: string;
  revertClockTime?: string;
};

type ValidationErrors = ScheduleValidationErrors & {
  operationName?: string;
  priceValue?: string;
  compareAtPriceValue?: string;
};

type ModalElement = HTMLElement & {
  showOverlay: () => void;
  hideOverlay: () => void;
};

type OperationPayload = ReturnType<typeof getSelectedOperationLog>;

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { admin } = await ensureShop(request);

  const products = await getProducts(admin);

  return {
    products,
  };
};

export const action = async ({ request }: ActionFunctionArgs) => {
  const { session } = await ensureShop(request);
  const formData = await request.formData();
  const operationValue = formData.get("operation");

  if (typeof operationValue !== "string") {
    return {
      success: false,
      message: "Missing operation data.",
    };
  }

  try {
    const operation = JSON.parse(operationValue) as OperationPayload;
    const validationMessage = getOperationPayloadError(operation);

    if (validationMessage) {
      return {
        success: false,
        message: validationMessage,
      };
    }

    const shopData = await getShop(session.shop);

    if (!shopData) {
      return {
        success: false,
        message: "Shop was not found.",
      };
    }

    await createOperation({
      shopId: shopData.id,
      name: operation.name,
      field: operation.field,
      payload: operation,
      filters: operation.products,
      scheduledAt: operation.schedule.start.date
        ? new Date(operation.schedule.start.date)
        : null,
      revertAt: operation.schedule.revert.date
        ? new Date(operation.schedule.revert.date)
        : null,
      isScheduled: operation.schedule.start.type === "schedule",
    });

    return {
      success: true,
      message: "Operation saved.",
    };
  } catch (error) {
    console.error("Failed to save operation:", error);

    return {
      success: false,
      message: "Failed to save operation.",
    };
  }
};

function getOperationPayloadError(operation: OperationPayload) {
  if (!operation.name?.trim()) {
    return "Operation name is required.";
  }

  if (operation.field === "price") {
    const compareAtPrice =
      "compareAtPrice" in operation.edit
        ? operation.edit.compareAtPrice
        : undefined;

    if (!operation.edit.value?.trim()) {
      return "Price value is required.";
    }

    if (
      compareAtPrice?.action === "change" &&
      compareAtPrice.value !== "currentPrice" &&
      !compareAtPrice.value?.trim()
    ) {
      return "Compare-at price value is required.";
    }
  }

  return null;
}

function getOperationValues() {
  const {
    operationName,
    fieldName,
    priceValue,
    productStatus,
    changeCompareAtPrice,
    compareAtPriceEditMethod,
    compareAtPriceValue,
    addTags,
    removeTags,
    scope,
    startTime,
    scheduledDate,
    scheduledTime,
    revertTime,
    revertDate,
    revertClockTime,
    editMethod,
  } = useOperationStore.getState();

  return {
    operationName,
    fieldName,
    priceValue,
    productStatus,
    changeCompareAtPrice,
    compareAtPriceEditMethod,
    compareAtPriceValue,
    addTags,
    removeTags,
    scope,
    startTime,
    scheduledDate,
    scheduledTime,
    revertTime,
    revertDate,
    revertClockTime,
    editMethod,
  };
}

function getScheduleValidationErrors() {
  const values = getOperationValues();
  const errors: ValidationErrors = {};
  const now = new Date();
  const startDateTime =
    values.startTime === "schedule"
      ? getScheduleDateTime(values.scheduledDate, values.scheduledTime)
      : now;
  const revertDateTime =
    values.revertTime === "true"
      ? getScheduleDateTime(values.revertDate, values.revertClockTime)
      : null;

  if (values.startTime === "schedule") {
    if (!values.scheduledDate) {
      errors.scheduledDate = "Select a schedule date.";
    }

    if (!values.scheduledTime) {
      errors.scheduledTime = "Select a schedule time.";
    }

    if (startDateTime && startDateTime <= now) {
      errors.scheduledTime = "Schedule time must be in the future.";
    }
  }

  if (values.revertTime === "true") {
    if (!values.revertDate) {
      errors.revertDate = "Select a revert date.";
    }

    if (!values.revertClockTime) {
      errors.revertClockTime = "Select a revert time.";
    }

    if (revertDateTime && revertDateTime <= now) {
      errors.revertClockTime = "Revert time must be in the future.";
    }

    if (revertDateTime && startDateTime && revertDateTime <= startDateTime) {
      errors.revertClockTime = "Revert time must be after the start time.";
    }
  }

  return errors;
}

function getValidationErrors() {
  const values = getOperationValues();
  const errors = getScheduleValidationErrors();

  if (!values.operationName.trim()) {
    errors.operationName = "Enter an operation name.";
  }

  if (values.fieldName === "price" && !values.priceValue.trim()) {
    errors.priceValue = "Enter a price value.";
  }

  if (
    values.fieldName === "price" &&
    values.changeCompareAtPrice === "change" &&
    values.compareAtPriceEditMethod !== "setCompareAtPriceAsCurrentPrice" &&
    !values.compareAtPriceValue.trim()
  ) {
    errors.compareAtPriceValue = "Enter a compare-at price value.";
  }

  return errors;
}

function getSelectedOperationLog() {
  const values = getOperationValues();
  const scheduledDateTime =
    values.startTime === "schedule"
      ? getScheduleDateTimeValue(values.scheduledDate, values.scheduledTime)
      : null;
  const revertDateTime =
    values.revertTime === "true"
      ? getScheduleDateTimeValue(values.revertDate, values.revertClockTime)
      : null;

  return {
    name: values.operationName,
    field: values.fieldName,
    edit:
      values.fieldName === "price"
        ? {
            method: values.editMethod,
            value: values.priceValue,
            unit: values.editMethod.includes("Percentage")
              ? "percent"
              : "amount",
            compareAtPrice:
              values.changeCompareAtPrice === "change"
                ? {
                    action: "change",
                    method: values.compareAtPriceEditMethod,
                    value:
                      values.compareAtPriceEditMethod ===
                      "setCompareAtPriceAsCurrentPrice"
                        ? "currentPrice"
                        : values.compareAtPriceValue,
                  }
                : { action: "dontChange" },
          }
        : values.fieldName === "compareAtPrice"
          ? {
              method: values.compareAtPriceEditMethod,
              value: values.compareAtPriceValue,
            }
          : values.fieldName === "status"
            ? {
                status: values.productStatus,
              }
            : {
                addTags: values.addTags,
                removeTags: values.removeTags,
              },
    products: {
      scope: values.scope,
    },
    schedule: {
      start: {
        type: values.startTime,
        date: scheduledDateTime,
        time: values.startTime === "schedule" ? values.scheduledTime : null,
      },
      revert: {
        enabled: values.revertTime === "true",
        date: revertDateTime,
        time: values.revertTime === "true" ? values.revertClockTime : null,
      },
    },
  };
}

export default function NewOperationPage() {
  const saveBarId = "operation-save-bar";
  const confirmationModalId = "confirmation-modal";

  const submit = useSubmit();
  const navigation = useNavigation();
  const actionData = useActionData<typeof action>();
  const { products } = useLoaderData();
  const cleanValuesRef = useRef(JSON.stringify(DEFAULT_OPERATION_VALUES));
  const [isDirty, setIsDirty] = useState(false);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const isSubmitting = navigation.state === "submitting";

  useEffect(() => {
    const unsubscribe = useOperationStore.subscribe(() => {
      const dirty =
        JSON.stringify(getOperationValues()) !== cleanValuesRef.current;

      setErrors({});
      setIsDirty(dirty);

      if (dirty) {
        shopify.saveBar.show(saveBarId);
      } else {
        shopify.saveBar.hide(saveBarId);
      }
    });

    return () => {
      unsubscribe();
      shopify.saveBar.hide(saveBarId);
    };
  }, []);

  useEffect(() => {
    if (!actionData) return;

    if (actionData.success) {
      const modal = document.getElementById(
        confirmationModalId,
      ) as ModalElement | null;

      modal?.hideOverlay();
      cleanValuesRef.current = JSON.stringify(getOperationValues());
      setIsDirty(false);
      shopify.saveBar.hide(saveBarId);
      shopify.toast.show(actionData.message);
      return;
    }

    shopify.toast.show(actionData.message || "Failed to save operation.");
  }, [actionData]);

  const handleSave = useCallback(async () => {
    const validationErrors = getValidationErrors();

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      shopify.toast.show("Fix the required fields before saving.");
      return;
    }

    const modal = document.getElementById(confirmationModalId) as ModalElement;

    modal.showOverlay();
  }, []);

  const handleConfirmSave = useCallback(() => {
    const values = getSelectedOperationLog();

    submit(
      { operation: JSON.stringify(values) },
      {
        method: "post",
      },
    );
  }, [submit]);

  const handleDiscard = useCallback(async () => {
    useOperationStore.setState(DEFAULT_OPERATION_VALUES);
    setErrors({});
    setIsDirty(false);
    await shopify.saveBar.hide(saveBarId);
  }, []);

  return (
    <s-page heading="New Operation">
      <ui-save-bar id={saveBarId}>
        <button
          variant="primary"
          loading={isSubmitting}
          disabled={isSubmitting || !isDirty}
          onClick={handleSave}
        >
          Save
        </button>

        <button onClick={handleDiscard} disabled={isSubmitting}>
          Discard
        </button>
      </ui-save-bar>

      <ConfirmationModal
        id={confirmationModalId}
        loading={isSubmitting}
        onSave={handleConfirmSave}
      />

      <OperationNameSection error={errors.operationName} />

      <PreviewSection products={products} />

      <FieldEditorSection
        errors={{
          priceValue: errors.priceValue,
          compareAtPriceValue: errors.compareAtPriceValue,
        }}
      />

      <ProductsScopeSection />

      <ScheduleSection errors={errors} />
    </s-page>
  );
}
