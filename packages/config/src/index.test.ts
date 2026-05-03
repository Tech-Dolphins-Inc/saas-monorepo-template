import { describe, expect, it } from "vitest";
import { getAppConfig } from "./index.js";

describe("getAppConfig", () => {
  it("parses defaults", () => {
    expect(getAppConfig({}).appUrl).toBe("http://localhost:3000");
  });
});
