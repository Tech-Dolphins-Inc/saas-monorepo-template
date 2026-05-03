import { describe, expect, it } from "vitest";
import { createExampleJobName } from "./jobs.js";

describe("createExampleJobName", () => {
  it("prefixes job names", () => {
    expect(createExampleJobName("sync")).toBe("example:sync");
  });
});
