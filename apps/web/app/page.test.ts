import { describe, expect, it } from "vitest";

import { landing } from "./landing";

describe("landing", () => {
  it("has starter copy", () => {
    expect(landing.headline).toContain("first useful workflow");
  });
});
