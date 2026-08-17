const TIME_ZONE = "Asia/Karachi";

export function getPakistanDateKey(date: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export function getPakistanStartOfDay(date: Date = new Date()): Date {
  const dateKey = getPakistanDateKey(date);

  const [year, month, day] = dateKey
    .split("-")
    .map(Number);

  return new Date(
    Date.UTC(
      year,
      month - 1,
      day
    )
  );
}

export { TIME_ZONE };
