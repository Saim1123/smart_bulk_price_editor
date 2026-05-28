import { EditMethod, CompareAtEditMethod, CompareAtPriceAction } from "app/types";

export function calculatePrice(
  originalPrice: string | number,
  value: string | number,
  method: EditMethod,
): string {
  const original = Number(originalPrice);
  const val = Number(value);

  if (isNaN(original)) return String(originalPrice);
  if (isNaN(val)) return original.toFixed(2);

  let updated = original;

  switch (method) {
    case "decreaseByPercentage":
      updated = original * (1 - val / 100);
      break;
    case "increaseByPercentage":
      updated = original * (1 + val / 100);
      break;
    case "fixedPrice":
      updated = val;
      break;
    case "decreaseByAmout":
      updated = original - val;
      break;
    case "increaseByAmout":
      updated = original + val;
      break;
  }

  return Math.max(0, updated).toFixed(2);
}

export function calculateCompareAtPrice(
  originalCompareAtPrice: string | number | null | undefined,
  originalPrice: string | number,
  changeCompareAtPrice: CompareAtPriceAction,
  compareAtPriceEditMethod: CompareAtEditMethod,
  compareAtPriceValue: string | number
): string {
  if (changeCompareAtPrice === "dontChange") {
    return originalCompareAtPrice ? String(originalCompareAtPrice) : "";
  }

  const originalPriceNum = Number(originalPrice);

  if (compareAtPriceEditMethod === "setCompareAtPriceAsCurrentPrice") {
    return isNaN(originalPriceNum) ? "" : originalPriceNum.toFixed(2);
  }

  const originalCompare = originalCompareAtPrice ? Number(originalCompareAtPrice) : 0;
  const val = Number(compareAtPriceValue);

  if (isNaN(originalCompare)) return originalCompareAtPrice ? String(originalCompareAtPrice) : "";
  if (isNaN(val)) return originalCompare.toFixed(2);

  let updated = originalCompare;

  switch (compareAtPriceEditMethod) {
    case "decreaseByPercentage":
      updated = originalCompare * (1 - val / 100);
      break;
    case "increaseByPercentage":
      updated = originalCompare * (1 + val / 100);
      break;
    case "fixedPrice":
      updated = val;
      break;
    case "decreaseByAmout":
      updated = originalCompare - val;
      break;
    case "increaseByAmout":
      updated = originalCompare + val;
      break;
  }

  return Math.max(0, updated).toFixed(2);
}
