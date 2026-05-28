import { create } from "zustand";
import { CallbackEvent } from "@shopify/polaris-types";

import {
  EditMethod,
  Field,
  ProductScope,
  ProductStatus,
  RevertTime,
  StartTime,
} from "app/types";

type PricePreviewMap = Record<string, number>;

type ProductStatusChoiceListTarget = EventTarget & {
  values: ProductStatus[];
};

type ProductScopeChoiceListTarget = EventTarget & {
  values: ProductScope[];
};

type StartTimeChoiceListTarget = EventTarget & {
  values: StartTime[];
};

type OperationStore = {
  operationName: string;
  fieldName: Field;
  priceValue: string;
  productStatus: ProductStatus;

  addTagInput: string;
  removeTagInput: string;

  addTags: string[];
  removeTags: string[];

  scope: ProductScope;

  startTime: StartTime;
  revertTime: RevertTime;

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
  setRevertTime: (value: RevertTime) => void;

  setEditMethod: (method: EditMethod) => void;

  onOperationNameChange: (event: CallbackEvent<"s-text-field">) => void;

  onFieldChange: (event: CallbackEvent<"s-select">) => void;

  onStatusChange: (event: CallbackEvent<"s-choice-list">) => void;

  onAddTagInputChange: (event: CallbackEvent<"s-text-field">) => void;

  onRemoveTagInputChange: (event: CallbackEvent<"s-text-field">) => void;

  onAddTags: () => void;
  onRemoveTags: () => void;

  onScopeChange: (event: CallbackEvent<"s-choice-list">) => void;

  onStartTimeChange: (event: CallbackEvent<"s-choice-list">) => void;

  onRevertTimeChange: (event: CallbackEvent<"s-checkbox">) => void;

  onEditMethodChange: (event: CallbackEvent<"s-select">) => void;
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

  revertTime: "false",

  editMethod: "decreaseByPercentage",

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

  setRevertTime: (value) => set({ revertTime: value }),

  setEditMethod: (method) => set({ editMethod: method }),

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

  onRevertTimeChange: (event) => {
    const target = event.target as HTMLInputElement;

    set({
      revertTime: target.checked ? "true" : "false",
    });
  },

  onEditMethodChange: (event) => {
    const target = event.target as HTMLSelectElement;

    set({
      editMethod: target.value as EditMethod,
    });
  },
}));
