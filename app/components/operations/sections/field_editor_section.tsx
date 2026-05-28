import { useOperationStore } from "app/stores/operation.store";

export function FieldEditorSection() {
  const fieldName = useOperationStore((state) => state.fieldName);
  const onFieldChange = useOperationStore((state) => state.onFieldChange);

  const priceValue = useOperationStore((state) => state.priceValue);
  const setPriceValue = useOperationStore((state) => state.setPriceValue);

  const productStatus = useOperationStore((state) => state.productStatus);
  const onStatusChange = useOperationStore((state) => state.onStatusChange);

  const addTagInput = useOperationStore((state) => state.addTagInput);
  const onAddTagInputChange = useOperationStore(
    (state) => state.onAddTagInputChange,
  );

  const addTags = useOperationStore((state) => state.addTags);
  const setAddTags = useOperationStore((state) => state.setAddTags);
  const onAddTags = useOperationStore((state) => state.onAddTags);

  const removeTagInput = useOperationStore((state) => state.removeTagInput);
  const onRemoveTagInputChange = useOperationStore(
    (state) => state.onRemoveTagInputChange,
  );

  const removeTags = useOperationStore((state) => state.removeTags);
  const setRemoveTags = useOperationStore((state) => state.setRemoveTags);
  const onRemoveTags = useOperationStore((state) => state.onRemoveTags);

  const editMethod = useOperationStore((state) => state.editMethod);
  const onEditMethodChange = useOperationStore(
    (state) => state.onEditMethodChange,
  );

  return (
    <s-section slot="aside">
      <s-heading>Field to edit</s-heading>
      <s-select label="Field" value={fieldName} onChange={onFieldChange}>
        <s-option-group label="Product fields">
          <s-option value="status">Status</s-option>
          <s-option value="tags">Tags</s-option>
        </s-option-group>
        <s-option-group label="Variant fields">
          <s-option value="price">Price</s-option>
          <s-option value="compareAtPrice">Compare at price</s-option>
        </s-option-group>
      </s-select>

      {fieldName === "status" && (
        <s-choice-list
          name="productStatus"
          values={[productStatus]}
          onChange={onStatusChange}
        >
          <s-choice value="active">Active</s-choice>
          <s-choice value="draft">Draft</s-choice>
          <s-choice value="archived">Archived</s-choice>
        </s-choice-list>
      )}

      {fieldName === "tags" && (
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
                onInput={onAddTagInputChange}
              />
            </div>

            <s-button
              variant="primary"
              disabled={addTagInput.trim() === ""}
              onClick={onAddTags}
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
                  setAddTags((prev: string[]) =>
                    prev.filter((val) => val !== tag),
                  )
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
                onInput={onRemoveTagInputChange}
              />
            </div>

            <s-button
              variant="primary"
              disabled={removeTagInput.trim() === ""}
              onClick={onRemoveTags}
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

      {fieldName === "price" && (
        <s-stack gap="base">
          <s-select
            label="Edit method"
            value={editMethod}
            onChange={onEditMethodChange}
          >
            <s-option value="decreaseByPercentage">
              Decrease by percentage
            </s-option>
            <s-option value="increaseByPercentage">
              Increase by percentage
            </s-option>
            <s-option value="fixedPrice">Set to fix value</s-option>
            <s-option value="decreaseByAmout">Decrease by amount</s-option>
            <s-option value="increaseByAmout">Increase by amount</s-option>
          </s-select>

          {editMethod === "decreaseByPercentage" && (
            <s-number-field
              label="Value"
              value={priceValue}
              onChange={(event) => {
                const value = (event.target as HTMLInputElement).value;
                setPriceValue(value);
              }}
              min={0}
              max={100}
              step={1}
              prefix="%"
            />
          )}

          <s-divider color="strong" />

          <s-stack gap="base">
            <s-heading>Compare at price</s-heading>

            <s-choice-list values={[""]} onChange={() => {}}>
              <s-choice value="">Don&apos;t change compare-at price</s-choice>
              <s-choice value="">Set the compare-at price</s-choice>
            </s-choice-list>
          </s-stack>
        </s-stack>
      )}
    </s-section>
  );
}
