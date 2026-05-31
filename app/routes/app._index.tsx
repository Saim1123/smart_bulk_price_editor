import type { HeadersFunction, LoaderFunctionArgs } from "react-router";
import { useLoaderData } from "react-router";
import { boundary } from "@shopify/shopify-app-react-router/server";

import { ensureShop } from "app/lib/auth.server";
import { getShop } from "app/db/shop.server";
import {
  getOperationOverview,
  getOperationsByShopId,
} from "app/db/operations.server";

import { HomeHero } from "app/components/home/home_hero";
import { HomeMetrics } from "app/components/home/home_metrics";
import { HomeOperationsTable } from "app/components/home/home_operations_table";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { session } = await ensureShop(request);
  const shop = await getShop(session.shop);

  if (!shop) {
    return {
      overview: {
        total: 0,
        completed: 0,
        reverted: 0,
        scheduled: 0,
      },
      operations: [],
      generatedAt: new Date().toISOString(),
    };
  }

  const [overview, operations] = await Promise.all([
    getOperationOverview(shop.id),
    getOperationsByShopId(shop.id),
  ]);

  return {
    overview,
    operations,
    generatedAt: new Date().toISOString(),
  };
};

export default function Index() {
  const { overview, operations } = useLoaderData<typeof loader>();

  return (
    <s-page heading="Smart Bulk Price Editor">
      <s-button
        slot="primary-action"
        href="/app/operations/new"
        variant="primary"
      >
        Create new operation
      </s-button>

      <HomeHero />

      <HomeMetrics overview={overview} />

      <HomeOperationsTable operations={operations} />
    </s-page>
  );
}

export const headers: HeadersFunction = (headersArgs) => {
  return boundary.headers(headersArgs);
};
