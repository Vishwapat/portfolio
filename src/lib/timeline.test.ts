import { describe, expect, it } from "vitest";
import { placeSpan, toYear } from "./timeline";

describe("toYear", () => {
  it("reads month and year labels", () => {
    expect(toYear("Sep 2019", new Date(2026, 0, 1))).toBeCloseTo(2019 + 8 / 12);
    expect(toYear("2024", new Date(2026, 0, 1))).toBe(2024);
  });

  it("resolves present to the given date", () => {
    expect(toYear("Present", new Date(2026, 11, 1))).toBeCloseTo(2026 + 11 / 12);
  });
});

describe("placeSpan", () => {
  it("maps a span onto percentages of the range", () => {
    expect(placeSpan(2020, 2022, 2019, 2027)).toEqual({ left: 12.5, width: 25 });
  });
});
