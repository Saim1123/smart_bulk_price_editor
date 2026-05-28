import { useOperationStore } from "app/stores/operation.store";

export function ScheduleSection() {
  const startTime = useOperationStore((state) => state.startTime);
  const onStartTimeChange = useOperationStore(
    (state) => state.onStartTimeChange,
  );

  const revertTime = useOperationStore((state) => state.revertTime);
  const onRevertTimeChange = useOperationStore(
    (state) => state.onRevertTimeChange,
  );

  return (
    <s-section slot="aside">
      <s-stack gap="base">
        <s-stack>
          <s-heading>Start time</s-heading>
          <s-choice-list
            name="startTime"
            values={[startTime]}
            onChange={onStartTimeChange}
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
            onChange={onRevertTimeChange}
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
  );
}
