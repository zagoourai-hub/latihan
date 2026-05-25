export type ChatRole = "user" | "assistant";

export type ChatbotPayload = {
  message: string;
};

export type ChatbotResponse = {
  message: string;
  reply: string;
  provider: string;
  model: string;
};
