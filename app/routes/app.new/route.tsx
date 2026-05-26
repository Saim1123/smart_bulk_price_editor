import { useState, useCallback } from "react";
import { ActionFunctionArgs, LoaderFunctionArgs } from "react-router";
import { CallbackEvent } from "@shopify/polaris-types";

import { ensureShop } from "app/lib/auth.server";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  await ensureShop(request);

  return null;
};

export const action = async ({ request }: ActionFunctionArgs) => {
  await ensureShop(request);

  return null;
};

type Field = "status" | "tags" | "price" | "compareAtPrice";
type ProductStatus = "active" | "draft" | "archived";
type ProductScope = "allProducts" | "collections" | "specificProducts";
type StartTime = "now" | "schedule";
type RevertTime = "true" | "false";

type ProductStatusChoiceListTarget = EventTarget & {
  values: ProductStatus[];
};

type ProductScopeChoiceListTarget = EventTarget & {
  values: ProductScope[];
};

type StartTimeChoiceListTarget = EventTarget & {
  values: StartTime[];
};

export default function NewOperationPage() {
  const [operationName, setOperationName] = useState<string>("");

  const [field, setField] = useState<Field>("price");
  const [status, setStatus] = useState<ProductStatus>("active");

  const [addTagInput, setAddTagInput] = useState<string>("");
  const [removeTagInput, setRemoveTagInput] = useState<string>("");

  const [addTags, setAddTags] = useState<string[]>([]);
  const [removeTags, setRemoveTags] = useState<string[]>([]);

  const [scope, setScope] = useState<ProductScope>("allProducts");

  const [startTime, setStartTime] = useState<StartTime>("now");
  const [revertTime, setRevertTime] = useState<RevertTime>("false");

  const handleOperationNameChange = useCallback(
    (event: CallbackEvent<"s-text-field">) => {
      const value = (event.target as HTMLInputElement).value;

      setOperationName(value);
    },
    [setOperationName],
  );

  const handleFieldChange = useCallback(
    (event: CallbackEvent<"s-select">) => {
      const value = (event.target as HTMLSelectElement).value as Field;

      setField(value);
    },
    [setField],
  );

  const handleStatusChange = useCallback(
    (event: CallbackEvent<"s-choice-list">) => {
      const target = event.target as ProductStatusChoiceListTarget;

      setStatus(target.values[0]);
    },
    [],
  );

  const handleAddTagInputChange = useCallback(
    (event: CallbackEvent<"s-text-field">) => {
      const value = (event.target as HTMLInputElement).value;

      setAddTagInput(value);
    },
    [],
  );

  const handleRemoveTagInputChange = useCallback(
    (event: CallbackEvent<"s-text-field">) => {
      const value = (event.target as HTMLInputElement).value;

      setRemoveTagInput(value);
    },
    [],
  );

  const handleAddTags = useCallback(() => {
    const tag = addTagInput.trim();

    if (!tag) return;

    if (!addTags.includes(tag)) {
      setAddTags([...addTags, tag]);
    }

    setAddTagInput("");
  }, [addTagInput, addTags]);

  const handleRemoveTags = useCallback(() => {
    const tag = removeTagInput.trim();

    if (!tag) return;

    if (!removeTags.includes(tag)) {
      setRemoveTags([...removeTags, tag]);
    }

    setRemoveTagInput("");
  }, [removeTagInput, removeTags]);

  const handleScopeChange = useCallback(
    (event: CallbackEvent<"s-choice-list">) => {
      const target = event.target as ProductScopeChoiceListTarget;

      setScope(target.values[0]);
    },
    [],
  );

  const handleStartTimeChange = useCallback(
    (event: CallbackEvent<"s-choice-list">) => {
      const target = event.target as StartTimeChoiceListTarget;

      setStartTime(target.values[0]);
    },
    [],
  );

  const handleRevertTimeChange = useCallback(
    (event: CallbackEvent<"s-checkbox">) => {
      const target = event.target as HTMLInputElement;

      setRevertTime(target.checked ? "true" : "false");
    },
    [],
  );

  return (
    <s-page heading="New Operation">
      <s-section slot="aside">
        <s-heading>Operation name</s-heading>
        <s-text-field
          label="Operation name"
          labelAccessibilityVisibility="exclusive"
          value={operationName}
          onChange={handleOperationNameChange}
          placeholder="New operation"
          required
        />
      </s-section>
      <s-section>
        <s-heading>Preview</s-heading>
      </s-section>
      <s-section slot="aside">
        <s-heading>Fields to edit</s-heading>
        <s-select label="Field" value={field} onChange={handleFieldChange}>
          <s-option-group label="Product fields">
            <s-option value="status">Status</s-option>
            <s-option value="tags">Tags</s-option>
          </s-option-group>
          <s-option-group label="Variant fields">
            <s-option value="price">Price</s-option>
            <s-option value="compareAtPrice">Compare at price</s-option>
          </s-option-group>
        </s-select>

        {field === "status" && (
          <s-choice-list
            name="productStatus"
            values={[status]}
            onChange={handleStatusChange}
          >
            <s-choice value="active">Active</s-choice>
            <s-choice value="draft">Draft</s-choice>
            <s-choice value="archived">Archived</s-choice>
          </s-choice-list>
        )}

        {field === "tags" && (
          <s-stack gap="base small">
            <div
              style={{
                display: "flex",
                alignItems: "end",
                gap: "8px",
              }}
            >
              <div style={{ flex: 1 }}>
                <s-text-field
                  label="Add tags"
                  value={addTagInput}
                  onInput={handleAddTagInputChange}
                />
              </div>

              <s-button
                variant="primary"
                disabled={addTagInput.trim() === ""}
                onClick={handleAddTags}
              >
                Add
              </s-button>
            </div>
            {addTags.length > 0 &&
              addTags.map((tag, index) => (
                <s-clickable-chip
                  key={`tag-${index}`}
                  removable
                  onRemove={() =>
                    setAddTags((prev) => prev.filter((val) => val !== tag))
                  }
                >
                  {tag}
                </s-clickable-chip>
              ))}

            <div
              style={{
                display: "flex",
                alignItems: "end",
                gap: "8px",
              }}
            >
              <div style={{ flex: 1 }}>
                <s-text-field
                  label="Remove tags"
                  value={removeTagInput}
                  onInput={handleRemoveTagInputChange}
                />
              </div>

              <s-button
                variant="primary"
                disabled={removeTagInput.trim() === ""}
                onClick={handleRemoveTags}
              >
                Add
              </s-button>
            </div>
            {removeTags.length > 0 &&
              removeTags.map((tag, index) => (
                <s-clickable-chip
                  key={`tag-${index}`}
                  removable
                  onRemove={() =>
                    setRemoveTags((prev) => prev.filter((val) => val !== tag))
                  }
                >
                  {tag}
                </s-clickable-chip>
              ))}
          </s-stack>
        )}
      </s-section>

      <s-section slot="aside">
        <s-heading>Apply to products</s-heading>

        <s-stack gap="base">
          <s-choice-list
            name="productScope"
            values={[scope]}
            onChange={handleScopeChange}
          >
            <s-choice value="allProducts">All products</s-choice>
            <s-choice value="collections">Collections</s-choice>
            <s-choice value="specificProducts">Specific products</s-choice>
          </s-choice-list>

          {scope === "collections" && (
            <div
              style={{
                display: "flex",
                alignItems: "end",
                gap: "8px",
              }}
            >
              <div style={{ flex: 1 }}>
                <s-text-field
                  label="Search collections"
                  labelAccessibilityVisibility="exclusive"
                  placeholder="Search collections"
                />
              </div>

              <s-button variant="secondary" onClick={() => {}}>
                Browse
              </s-button>
            </div>
          )}

          {scope === "specificProducts" && (
            <div
              style={{
                display: "flex",
                alignItems: "end",
                gap: "8px",
              }}
            >
              <div style={{ flex: 1 }}>
                <s-text-field
                  label="Search products"
                  labelAccessibilityVisibility="exclusive"
                  placeholder="Search products"
                />
              </div>

              <s-button variant="secondary" onClick={() => {}}>
                Browse
              </s-button>
            </div>
          )}
        </s-stack>
      </s-section>

      <s-section slot="aside">
        <s-stack gap="base">
          <s-stack>
            <s-heading>Start time</s-heading>
            <s-choice-list
              name="startTime"
              values={[startTime]}
              onChange={handleStartTimeChange}
            >
              <s-choice value="now">Now</s-choice>
              <s-choice value="schedule">Schedule the edit</s-choice>
            </s-choice-list>

            {startTime === "schedule" && (
              <s-stack gap="base" alignItems="center">
                <s-date-field
                  label="Schedule date"
                  labelAccessibilityVisibility="exclusive"
                />
                <s-date-picker
                  type="single"
                  name="appointment-date"
                  disallow="past"
                  allow="2024-06-01--2024-06-31"
                  view="2024-06"
                />
              </s-stack>
            )}
          </s-stack>
          <s-divider color="strong" />
          <s-stack>
            <s-heading>Revert time</s-heading>
            <s-checkbox
              label="Schedule the revert"
              value={revertTime}
              onChange={handleRevertTimeChange}
            />
            {revertTime === "true" && (
              <s-stack gap="base" alignItems="center">
                <s-date-field
                  label="Schedule date"
                  labelAccessibilityVisibility="exclusive"
                />
                <s-date-picker
                  type="single"
                  name="appointment-date"
                  disallow="past"
                  allow="2024-06-01--2024-06-31"
                  view="2024-06"
                />
              </s-stack>
            )}
          </s-stack>
        </s-stack>
      </s-section>
    </s-page>
  );
}
