import { useOperationStore } from "app/stores/operation.store";

export function OperationNameSection() {
  const operationName = useOperationStore((state) => state.operationName);

  const onOperationNameChange = useOperationStore(
    (state) => state.onOperationNameChange,
  );

  return (
    <s-section slot="aside">
      <s-heading>Operation name</s-heading>
      <s-text-field
        label="Operation name"
        labelAccessibilityVisibility="exclusive"
        value={operationName}
        onChange={onOperationNameChange}
        placeholder="New operation"
        required
      />
    </s-section>
  );
}
