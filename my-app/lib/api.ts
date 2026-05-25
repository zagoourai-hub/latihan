import { ChatbotPayload, ChatbotResponse } from "@/features/types/chat";

export async function chatbotResponse(
  payload: ChatbotPayload
): Promise<ChatbotResponse> {
  const response = await fetch(
    "http://localhost:3000/chat/message",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    }
  );

  // 🔥 AMBIL TEXT DULU (ANTI ERROR HTML)
  const text = await response.text();
  const data = JSON.parse(text);

 if (!response.ok) {
    throw new Error(data.message || "Request gagal");
  }

  return data;
}