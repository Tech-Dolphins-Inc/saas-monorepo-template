import { describe, expect, it } from "vitest";
import { createSystemPrompt } from "./index.js";

describe("createSystemPrompt", () => {
  it("creates a system prompt", () => {
    expect(createSystemPrompt("Example").role).toBe("system");
  });
});
