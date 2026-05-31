import { useOperationStore } from "app/stores/operation.store";

type OperationNameSectionProps = {
  error?: string;
};

export function OperationNameSection({ error }: OperationNameSectionProps) {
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
        onInput={onOperationNameChange}
        placeholder="New operation"
        required
        error={error}
      />
    </s-section>
  );
}
