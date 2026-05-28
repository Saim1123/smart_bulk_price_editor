import { useOperationStore } from "app/stores/operation.store";

export function ScheduleSection() {
  const startTime = useOperationStore((state) => state.startTime);
  const onStartTimeChange = useOperationStore(
    (state) => state.onStartTimeChange,
  );
  const scheduledDate = useOperationStore((state) => state.scheduledDate);
  const onScheduledDateChange = useOperationStore(
    (state) => state.onScheduledDateChange,
  );

  const revertTime = useOperationStore((state) => state.revertTime);
  const onRevertTimeChange = useOperationStore(
    (state) => state.onRevertTimeChange,
  );
  const revertDate = useOperationStore((state) => state.revertDate);
  const onRevertDateChange = useOperationStore(
    (state) => state.onRevertDateChange,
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
                value={scheduledDate}
                onChange={onScheduledDateChange}
                onInput={onScheduledDateChange}
              />
              <s-date-picker
                type="single"
                name="appointment-date"
                disallow="past"
                value={scheduledDate}
                view={scheduledDate.slice(0, 7) || "2026-06"}
                onChange={onScheduledDateChange}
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
                value={revertDate}
                onChange={onRevertDateChange}
                onInput={onRevertDateChange}
              />
              <s-date-picker
                type="single"
                name="appointment-date"
                disallow="past"
                value={revertDate}
                view={revertDate.slice(0, 7) || "2026-06"}
                onChange={onRevertDateChange}
              />
            </s-stack>
          )}
        </s-stack>
      </s-stack>
    </s-section>
  );
}
