export const JAKARTA_TIME_ZONE = "Asia/Jakarta";

export type JakartaTime = {
  weekday: number;
  hour: number;
  minute: number;
  label: string;
};

export type Availability = "open" | "appointment" | "closed";

const weekdayIndex: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

export function getJakartaTime(now: Date = new Date()): JakartaTime {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: JAKARTA_TIME_ZONE,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(now);

  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";

  const weekday = weekdayIndex[get("weekday")] ?? 1;
  const hour = Number(get("hour")) % 24;
  const minute = Number(get("minute"));

  return {
    weekday,
    hour,
    minute,
    label: `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`,
  };
}

export function getAvailability(time: JakartaTime): Availability {
  const minutes = time.hour * 60 + time.minute;

  if (time.weekday === 0) return "closed";
  if (time.weekday === 6) return "appointment";
  if (minutes < 8 * 60 || minutes >= 18 * 60) return "closed";
  return "open";
}

export function formatJakartaClock(time: JakartaTime): string {
  return `${time.label} WIB`;
}
