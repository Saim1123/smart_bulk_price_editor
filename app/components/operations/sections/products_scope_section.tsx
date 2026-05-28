import { useOperationStore } from "app/stores/operation.store";

export function ProductsScopeSection() {
  const scope = useOperationStore((state) => state.scope);
  const onScopeChange = useOperationStore((state) => state.onScopeChange);

  return (
    <s-section slot="aside">
      <s-heading>Apply to products</s-heading>

      <s-stack gap="base">
        <s-choice-list
          name="productScope"
          values={[scope]}
          onChange={onScopeChange}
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
  );
}
