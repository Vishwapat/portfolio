const months = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

/** "Sep 2019" or "2024" to a fractional year; "Present" resolves to the given date */
export function toYear(label: string, now: Date): number {
  if (label.toLowerCase() === "present") return now.getFullYear() + now.getMonth() / 12;
  const [first, second] = label.trim().split(/\s+/);
  if (second) {
    const month = months.indexOf(first!.slice(0, 3).toLowerCase());
    return Number(second) + Math.max(month, 0) / 12;
  }
  return Number(first);
}

/** left offset and width in percent for a span inside [min, max] */
export function placeSpan(start: number, end: number, min: number, max: number) {
  const range = max - min;
  return {
    left: ((start - min) / range) * 100,
    width: (Math.max(end - start, 0.08) / range) * 100,
  };
}
