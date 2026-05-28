import { getProducts } from "app/graphql/products";
import { useOperationStore } from "app/stores/operation.store";

import { StatusTable } from "../tables/status_table";
import { TagsTable } from "../tables/tags_table";
import { PriceTable } from "../tables/price_table";
import { CompareAtPriceTable } from "../tables/compare_at_price_table";

type Products = Awaited<ReturnType<typeof getProducts>>;

export interface PreviewSectionProps {
  products: Products;
}

export function PreviewSection({ products }: PreviewSectionProps) {
  const fieldName = useOperationStore((state) => state.fieldName);

  return (
    <>
      {fieldName === "status" && <StatusTable products={products} />}
      {fieldName === "tags" && <TagsTable products={products} />}
      {fieldName === "price" && <PriceTable products={products} />}
      {fieldName === "compareAtPrice" && (
        <CompareAtPriceTable products={products} />
      )}
    </>
  );
}
