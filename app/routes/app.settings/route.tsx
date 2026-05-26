import type { ActionFunctionArgs, LoaderFunctionArgs } from "react-router";
import {
  useLoaderData,
  useSubmit,
  useNavigation,
  useActionData,
} from "react-router";
import { useCallback, useEffect, useState } from "react";

import { ensureShop } from "app/lib/auth.server";
import { getShop } from "app/db/shop.server";
import { getShopSettings, updateShopSettings } from "app/db/settings.server";

const TIME_ZONES = Intl.supportedValuesOf("timeZone");

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const { session } = await ensureShop(request);

  const { shop } = session;

  const shopData = await getShop(shop);
  let settings;

  if (shopData) {
    settings = await getShopSettings(shopData.id as string);
  }

  return { timeZone: settings?.timeZone };
};

export const action = async ({ request }: ActionFunctionArgs) => {
  const { session } = await ensureShop(request);
  const { shop } = session;

  const formData = await request.formData();
  const timeZone = formData.get("timeZone") as string;

  try {
    const shopData = await getShop(shop);
    if (shopData) {
      await updateShopSettings(shopData.id as string, { timeZone });
    }

    return { success: true };
  } catch (error) {
    console.error("Failed to update settings:", error);
    return { success: false };
  }
};

export default function SettingsPage() {
  const saveBarId = "settings-save-bar";

  const submit = useSubmit();
  const navigation = useNavigation();
  const action = useActionData();
  const { timeZone } = useLoaderData<typeof loader>();

  const [currentTimeZone, setCurrentTimeZone] = useState(timeZone);
  const [isDirty, setIsDirty] = useState(false);

  const isSubmitting = navigation.state === "submitting";

  useEffect(() => {
    if (action?.success) {
      setIsDirty(false);

      shopify.saveBar.hide(saveBarId);
      shopify.toast.show("Settings saved");
    }
  }, [action]);

  const handleChange = useCallback(
    (e: Event) => {
      const value = (e.target as HTMLSelectElement).value;

      setCurrentTimeZone(value);
      const dirty = value !== timeZone;
      setIsDirty(dirty);

      if (dirty) {
        shopify.saveBar.show(saveBarId);
      } else {
        shopify.saveBar.hide(saveBarId);
      }
    },
    [timeZone],
  );

  const handleSave = useCallback(async () => {
    submit({ timeZone: currentTimeZone as string }, { method: "post" });
  }, [currentTimeZone, submit]);

  const handleDiscard = useCallback(async () => {
    setCurrentTimeZone(timeZone);
    setIsDirty(false);

    await shopify.saveBar.hide(saveBarId);
  }, [timeZone]);

  return (
    <s-page heading="Settings">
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

      <s-section>
        <s-stack gap="small">
          <s-stack direction="inline" alignItems="center" gap="small">
            <s-icon type="calendar-time"></s-icon>
            <s-text type="strong">Time zone</s-text>
          </s-stack>
          <s-text color="subdued">Sets the time for task schedule</s-text>
          <s-select
            name="timeZone"
            value={currentTimeZone}
            onChange={handleChange}
          >
            {TIME_ZONES.map((val) => (
              <s-option key={val} value={val}>
                {val}
              </s-option>
            ))}
          </s-select>
        </s-stack>
      </s-section>
    </s-page>
  );
}
