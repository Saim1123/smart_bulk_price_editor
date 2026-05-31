export type ScheduleTimeOption = {
  label: string;
  value: string;
};

const INTERVAL_MINUTES = 15;

function formatTime(totalMinutes: number) {
  const hour24 = Math.floor(totalMinutes / 60);
  const minute = totalMinutes % 60;
  const period = hour24 >= 12 ? "PM" : "AM";
  const hour12 = hour24 % 12 || 12;

  return `${hour12}:${minute.toString().padStart(2, "0")} ${period}`;
}

export const SCHEDULE_TIME_OPTIONS: ScheduleTimeOption[] = Array.from(
  { length: (24 * 60) / INTERVAL_MINUTES },
  (_, index) => {
    const value = formatTime(index * INTERVAL_MINUTES);

    return { label: value, value };
  },
);

function parseScheduleTime(time: string) {
  const match = time.match(/^(\d{1,2}):(\d{2}) (AM|PM)$/);

  if (!match) return null;

  const [, hourValue, minuteValue, period] = match;
  const hour = Number(hourValue);
  const minute = Number(minuteValue);

  if (hour < 1 || hour > 12 || minute < 0 || minute > 59) return null;

  const hour24 =
    period === "AM" ? (hour === 12 ? 0 : hour) : hour === 12 ? 12 : hour + 12;

  return {
    hour: hour24.toString().padStart(2, "0"),
    minute: minute.toString().padStart(2, "0"),
  };
}

export function getScheduleDateTimeValue(date: string, time: string) {
  const parsedTime = parseScheduleTime(time);

  if (!date || !parsedTime) return null;

  return `${date}T${parsedTime.hour}:${parsedTime.minute}:00`;
}

export function getScheduleDateTime(date: string, time: string) {
  const value = getScheduleDateTimeValue(date, time);

  if (!value) return null;

  const dateTime = new Date(value);

  return Number.isNaN(dateTime.getTime()) ? null : dateTime;
}
