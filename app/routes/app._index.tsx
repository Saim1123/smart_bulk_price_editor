import type {
  ActionFunctionArgs,
  HeadersFunction,
  LoaderFunctionArgs,
} from "react-router";
import { boundary } from "@shopify/shopify-app-react-router/server";

import { ensureShop } from "app/lib/auth.server";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  await ensureShop(request);

  return null;
};

export const action = async ({ request }: ActionFunctionArgs) => {
  await ensureShop(request);

  return null;
};

export default function Index() {
  return (
    <s-page heading="Smart Bulk Price Editor">
      <s-button slot="primary-action" onClick={() => {}}>
        Create new operation
      </s-button>

      <s-section>
        <s-grid gridTemplateColumns="1fr 1fr 1fr 1fr">
          <s-box>
            <s-box>
              <s-heading>Scheduled</s-heading>
            </s-box>
            <s-text type="strong">12</s-text>
          </s-box>

          <s-box>
            <s-box>
              <s-heading>Running</s-heading>
            </s-box>
            <s-text type="strong">3</s-text>
          </s-box>

          <s-box>
            <s-box>
              <s-heading>Products affected</s-heading>
            </s-box>
            <s-text type="strong">154</s-text>
          </s-box>

          <s-box>
            <s-box>
              <s-heading>Last completed</s-heading>
            </s-box>
            <s-text type="strong">2h ago</s-text>
          </s-box>
        </s-grid>
      </s-section>
    </s-page>
  );
}

export const headers: HeadersFunction = (headersArgs) => {
  return boundary.headers(headersArgs);
};
