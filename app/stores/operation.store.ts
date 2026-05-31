import { create } from "zustand";
import { CallbackEvent } from "@shopify/polaris-types";

import {
  EditMethod,
  Field,
  ProductScope,
  ProductStatus,
  RevertTime,
  StartTime,
  CompareAtEditMethod,
  CompareAtPriceAction,
} from "app/types";

type ProductStatusChoiceListTarget = EventTarget & {
  values: ProductStatus[];
};

type ProductScopeChoiceListTarget = EventTarget & {
  values: ProductScope[];
};

type StartTimeChoiceListTarget = EventTarget & {
  values: StartTime[];
};

type DateFieldTarget = EventTarget & {
  value?: string;
  values?: string[];
};

type SelectTarget = EventTarget & {
  value: string;
};

type CompareAtPriceActionChoiceListTarget = EventTarget & {
  values: CompareAtPriceAction[];
};

type OperationStore = {
  operationName: string;
  fieldName: Field;
  priceValue: string;
  productStatus: ProductStatus;

  changeCompareAtPrice: CompareAtPriceAction;
  compareAtPriceEditMethod: CompareAtEditMethod;
  compareAtPriceValue: string;

  addTagInput: string;
  removeTagInput: string;

  addTags: string[];
  removeTags: string[];

  scope: ProductScope;

  startTime: StartTime;
  scheduledDate: string;
  scheduledTime: string;
  revertTime: RevertTime;
  revertDate: string;
  revertClockTime: string;

  editMethod: EditMethod;

  setOperationName: (value: string) => void;
  setFieldName: (field: Field) => void;
  setPriceValue: (value: string) => void;
  setProductStatus: (status: ProductStatus) => void;

  setAddTagInput: (value: string) => void;
  setRemoveTagInput: (value: string) => void;

  setAddTags: (tags: string[]) => void;
  setRemoveTags: (tags: string[]) => void;

  setScope: (scope: ProductScope) => void;

  setStartTime: (time: StartTime) => void;
  setScheduledDate: (value: string) => void;
  setScheduledTime: (value: string) => void;
  setRevertTime: (value: RevertTime) => void;
  setRevertDate: (value: string) => void;
  setRevertClockTime: (value: string) => void;

  setEditMethod: (method: EditMethod) => void;

  setChangeCompareAtPrice: (value: CompareAtPriceAction) => void;
  setCompareAtPriceEditMethod: (method: CompareAtEditMethod) => void;
  setCompareAtPriceValue: (value: string) => void;

  onOperationNameChange: (event: CallbackEvent<"s-text-field">) => void;

  onFieldChange: (event: CallbackEvent<"s-select">) => void;

  onStatusChange: (event: CallbackEvent<"s-choice-list">) => void;

  onAddTagInputChange: (event: CallbackEvent<"s-text-field">) => void;

  onRemoveTagInputChange: (event: CallbackEvent<"s-text-field">) => void;

  onAddTags: () => void;
  onRemoveTags: () => void;

  onScopeChange: (event: CallbackEvent<"s-choice-list">) => void;

  onStartTimeChange: (event: CallbackEvent<"s-choice-list">) => void;
  onScheduledDateChange: (
    event: CallbackEvent<"s-date-field"> | CallbackEvent<"s-date-picker">,
  ) => void;
  onScheduledTimeChange: (event: CallbackEvent<"s-select">) => void;

  onRevertTimeChange: (event: CallbackEvent<"s-checkbox">) => void;
  onRevertDateChange: (
    event: CallbackEvent<"s-date-field"> | CallbackEvent<"s-date-picker">,
  ) => void;
  onRevertClockTimeChange: (event: CallbackEvent<"s-select">) => void;

  onEditMethodChange: (event: CallbackEvent<"s-select">) => void;

  onChangeCompareAtPriceChange: (event: CallbackEvent<"s-choice-list">) => void;
  onCompareAtPriceEditMethodChange: (event: CallbackEvent<"s-select">) => void;
};

export const useOperationStore = create<OperationStore>((set, get) => ({
  operationName: "",
  fieldName: "price",
  priceValue: "",
  productStatus: "active",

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

  changeCompareAtPrice: "dontChange",
  compareAtPriceEditMethod: "decreaseByPercentage",
  compareAtPriceValue: "",

  setOperationName: (value) => set({ operationName: value }),

  setFieldName: (field) => set({ fieldName: field }),

  setPriceValue: (value) => set({ priceValue: value }),

  setProductStatus: (status) => set({ productStatus: status }),

  setAddTagInput: (value) => set({ addTagInput: value }),

  setRemoveTagInput: (value) => set({ removeTagInput: value }),

  setAddTags: (tags) => set({ addTags: tags }),

  setRemoveTags: (tags) => set({ removeTags: tags }),

  setScope: (scope) => set({ scope }),

  setStartTime: (time) => set({ startTime: time }),
  setScheduledDate: (value) => set({ scheduledDate: value }),
  setScheduledTime: (value) => set({ scheduledTime: value }),

  setRevertTime: (value) => set({ revertTime: value }),
  setRevertDate: (value) => set({ revertDate: value }),
  setRevertClockTime: (value) => set({ revertClockTime: value }),

  setEditMethod: (method) => set({ editMethod: method }),

  setChangeCompareAtPrice: (value) => set({ changeCompareAtPrice: value }),
  setCompareAtPriceEditMethod: (method) =>
    set({ compareAtPriceEditMethod: method }),
  setCompareAtPriceValue: (value) => set({ compareAtPriceValue: value }),

  onOperationNameChange: (event) => {
    const value = (event.target as HTMLInputElement).value;

    set({ operationName: value });
  },

  onFieldChange: (event) => {
    const value = (event.target as HTMLSelectElement).value as Field;

    set({ fieldName: value });
  },

  onStatusChange: (event) => {
    const target = event.target as ProductStatusChoiceListTarget;

    set({
      productStatus: target.values[0],
    });
  },

  onAddTagInputChange: (event) => {
    const value = (event.target as HTMLInputElement).value;

    set({ addTagInput: value });
  },

  onRemoveTagInputChange: (event) => {
    const value = (event.target as HTMLInputElement).value;

    set({ removeTagInput: value });
  },

  onAddTags: () => {
    const { addTagInput, addTags } = get();

    const tag = addTagInput.trim();

    if (!tag) return;

    if (!addTags.includes(tag)) {
      set({
        addTags: [...addTags, tag],
      });
    }

    set({ addTagInput: "" });
  },

  onRemoveTags: () => {
    const { removeTagInput, removeTags } = get();

    const tag = removeTagInput.trim();

    if (!tag) return;

    if (!removeTags.includes(tag)) {
      set({
        removeTags: [...removeTags, tag],
      });
    }

    set({ removeTagInput: "" });
  },

  onScopeChange: (event) => {
    const target = event.target as ProductScopeChoiceListTarget;

    set({
      scope: target.values[0],
    });
  },

  onStartTimeChange: (event) => {
    const target = event.target as StartTimeChoiceListTarget;

    set({
      startTime: target.values[0],
    });
  },

  onScheduledDateChange: (event) => {
    const target = event.target as DateFieldTarget;
    const value = target.value ?? target.values?.[0] ?? "";

    set({
      scheduledDate: value,
    });
  },

  onScheduledTimeChange: (event) => {
    const target = event.target as SelectTarget;

    set({
      scheduledTime: target.value,
    });
  },

  onRevertTimeChange: (event) => {
    const target = event.target as HTMLInputElement;

    set({
      revertTime: target.checked ? "true" : "false",
    });
  },

  onRevertDateChange: (event) => {
    const target = event.target as DateFieldTarget;
    const value = target.value ?? target.values?.[0] ?? "";

    set({
      revertDate: value,
    });
  },

  onRevertClockTimeChange: (event) => {
    const target = event.target as SelectTarget;

    set({
      revertClockTime: target.value,
    });
  },

  onEditMethodChange: (event) => {
    const target = event.target as HTMLSelectElement;

    set({
      editMethod: target.value as EditMethod,
    });
  },

  onChangeCompareAtPriceChange: (event) => {
    const target = event.target as CompareAtPriceActionChoiceListTarget;

    set({
      changeCompareAtPrice: target.values[0],
    });
  },

  onCompareAtPriceEditMethodChange: (event) => {
    const target = event.target as HTMLSelectElement;

    set({
      compareAtPriceEditMethod: target.value as CompareAtEditMethod,
    });
  },
}));
