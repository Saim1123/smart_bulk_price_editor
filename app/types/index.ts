export type Field = "status" | "tags" | "price" | "compareAtPrice";

export type ProductStatus = "active" | "draft" | "archived";

export type ProductScope = "allProducts" | "collections" | "specificProducts";

export type StartTime = "now" | "schedule";

export type RevertTime = "true" | "false";
export type EditMethod =
  | "decreaseByPercentage"
  | "increaseByPercentage"
  | "fixedPrice"
  | "decreaseByAmout"
  | "increaseByAmout";

export type CompareAtPriceAction = "dontChange" | "change";

export type CompareAtEditMethod =
  | "decreaseByPercentage"
  | "increaseByPercentage"
  | "fixedPrice"
  | "decreaseByAmout"
  | "increaseByAmout"
  | "setCompareAtPriceAsCurrentPrice";
