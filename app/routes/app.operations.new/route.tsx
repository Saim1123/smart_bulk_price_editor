import {
  ActionFunctionArgs,
  LoaderFunctionArgs,
  useLoaderData,
} from "react-router";

import { ensureShop } from "app/lib/auth.server";
import { getProducts } from "app/graphql/products";

import { OperationNameSection } from "app/components/operations/sections/operation_name_section";
import { PreviewSection } from "app/components/operations/sections/preview_section";
import { FieldEditorSection } from "app/components/operations/sections/field_editor_section";
import { ProductsScopeSection } from "app/components/operations/sections/products_scope_section";
import { ScheduleSection } from "app/components/operations/sections/schedule_section";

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

export default function NewOperationPage() {
  const { products } = useLoaderData();

  return (
    <s-page heading="New Operation">
      <OperationNameSection />

      <PreviewSection products={products} />

      <FieldEditorSection />

      <ProductsScopeSection />

      <ScheduleSection />
    </s-page>
  );
}
