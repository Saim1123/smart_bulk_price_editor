import {
  ActionFunctionArgs,
  LoaderFunctionArgs,
  useLoaderData,
} from "react-router";
import { useCallback, useEffect, useRef, useState } from "react";

import { ensureShop } from "app/lib/auth.server";
import { getProducts } from "app/graphql/products";
import { useOperationStore } from "app/stores/operation.store";

import { OperationNameSection } from "app/components/operations/sections/operation_name_section";
import { PreviewSection } from "app/components/operations/sections/preview_section";
import { FieldEditorSection } from "app/components/operations/sections/field_editor_section";
import { ProductsScopeSection } from "app/components/operations/sections/products_scope_section";
import { ScheduleSection } from "app/components/operations/sections/schedule_section";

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
  revertTime: "false",
  revertDate: "",
  editMethod: "decreaseByPercentage",
} satisfies ReturnType<typeof getOperationValues> & {
  addTagInput: string;
  removeTagInput: string;
};

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { admin } = await ensureShop(request);

  const products = await getProducts(admin);

  return {
    products,
  };
};

export const action = async ({ request }: ActionFunctionArgs) => {
  await ensureShop(request);

  return null;
};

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
    revertTime,
    revertDate,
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
    revertTime,
    revertDate,
    editMethod,
  };
}

function getSelectedOperationLog() {
  const values = getOperationValues();

  return {
    name: values.operationName,
    field: values.fieldName,
    edit:
      values.fieldName === "price"
        ? {
            method: values.editMethod,
            value: values.priceValue,
            unit: values.editMethod.includes("Percentage") ? "percent" : "amount",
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
        date: values.startTime === "schedule" ? values.scheduledDate : null,
      },
      revert: {
        enabled: values.revertTime === "true",
        date: values.revertTime === "true" ? values.revertDate : null,
      },
    },
  };
}

export default function NewOperationPage() {
  const saveBarId = "operation-save-bar";
  const { products } = useLoaderData();
  const cleanValuesRef = useRef(JSON.stringify(DEFAULT_OPERATION_VALUES));
  const [isDirty, setIsDirty] = useState(false);

  useEffect(() => {
    const unsubscribe = useOperationStore.subscribe(() => {
      const dirty = JSON.stringify(getOperationValues()) !== cleanValuesRef.current;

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

  const handleSave = useCallback(async () => {
    const values = getSelectedOperationLog();

    console.log("Selected operation values:", values);
    cleanValuesRef.current = JSON.stringify(DEFAULT_OPERATION_VALUES);
    setIsDirty(false);
    await shopify.saveBar.hide(saveBarId);
  }, []);

  const handleDiscard = useCallback(async () => {
    useOperationStore.setState(DEFAULT_OPERATION_VALUES);
    setIsDirty(false);
    await shopify.saveBar.hide(saveBarId);
  }, []);

  return (
    <s-page heading="New Operation">
      <ui-save-bar id={saveBarId}>
        <button variant="primary" disabled={!isDirty} onClick={handleSave}>
          Save
        </button>

        <button onClick={handleDiscard}>Discard</button>
      </ui-save-bar>

      <OperationNameSection />

      <PreviewSection products={products} />

      <FieldEditorSection />

      <ProductsScopeSection />

      <ScheduleSection />
    </s-page>
  );
}
