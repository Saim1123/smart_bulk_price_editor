import { useOperationStore } from "app/stores/operation.store";
import { SCHEDULE_TIME_OPTIONS } from "app/utils/schedule_time";

type ScheduleSectionProps = {
  errors?: {
    scheduledDate?: string;
    scheduledTime?: string;
    revertDate?: string;
    revertClockTime?: string;
  };
};

export function ScheduleSection({ errors = {} }: ScheduleSectionProps) {
  const startTime = useOperationStore((state) => state.startTime);
  const onStartTimeChange = useOperationStore(
    (state) => state.onStartTimeChange,
  );
  const scheduledDate = useOperationStore((state) => state.scheduledDate);
  const onScheduledDateChange = useOperationStore(
    (state) => state.onScheduledDateChange,
  );
  const scheduledTime = useOperationStore((state) => state.scheduledTime);
  const onScheduledTimeChange = useOperationStore(
    (state) => state.onScheduledTimeChange,
  );

  const revertTime = useOperationStore((state) => state.revertTime);
  const onRevertTimeChange = useOperationStore(
    (state) => state.onRevertTimeChange,
  );
  const revertDate = useOperationStore((state) => state.revertDate);
  const onRevertDateChange = useOperationStore(
    (state) => state.onRevertDateChange,
  );
  const revertClockTime = useOperationStore((state) => state.revertClockTime);
  const onRevertClockTimeChange = useOperationStore(
    (state) => state.onRevertClockTimeChange,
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
                error={errors.scheduledDate}
              />
              <s-select
                label="Schedule time"
                value={scheduledTime}
                onChange={onScheduledTimeChange}
                error={errors.scheduledTime}
              >
                <s-option value="">Select a time</s-option>
                {SCHEDULE_TIME_OPTIONS.map((option) => (
                  <s-option key={option.value} value={option.value}>
                    {option.label}
                  </s-option>
                ))}
              </s-select>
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
                error={errors.revertDate}
              />
              <s-select
                label="Revert time"
                value={revertClockTime}
                onChange={onRevertClockTimeChange}
                error={errors.revertClockTime}
              >
                <s-option value="">Select a time</s-option>
                {SCHEDULE_TIME_OPTIONS.map((option) => (
                  <s-option key={option.value} value={option.value}>
                    {option.label}
                  </s-option>
                ))}
              </s-select>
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
