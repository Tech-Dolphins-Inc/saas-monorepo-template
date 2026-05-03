export type PromptMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

export function createSystemPrompt(productName: string): PromptMessage {
  return {
    role: "system",
    content: `You are helping build ${productName}. Be concise, accurate, and safe.`,
  };
}
