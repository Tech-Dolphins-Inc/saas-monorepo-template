import { describe, expect, it } from "vitest";
import { asEntityId } from "./index.js";

describe("asEntityId", () => {
  it("rejects empty ids", () => {
    expect(() => asEntityId("")).toThrow("EntityId cannot be empty");
  });
});
