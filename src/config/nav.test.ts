import { describe, expect, it } from "vitest";
import { activeHref, headerNav, nav } from "./nav";

describe("activeHref", () => {
  it("matches home only on the root path", () => {
    expect(activeHref(nav, "/")).toBe("/");
    expect(activeHref(headerNav, "/")).toBeUndefined();
  });

  it("matches nested routes to their section", () => {
    expect(activeHref(nav, "/projects/portfolio")).toBe("/projects");
  });

  it("returns undefined for unknown sections", () => {
    expect(activeHref(nav, "/nope")).toBeUndefined();
  });

  it("uses unique links", () => {
    for (const list of [nav, headerNav]) {
      expect(new Set(list.map((item) => item.href)).size).toBe(list.length);
    }
  });
});
