import z from "zod";

const ChatSchema = z.object({
   message: z
  .string()
  .min(2, "Pesan minimal 2 karakter")
  .max(1000)
});


export type ChatbotformValues = z.infer<typeof ChatSchema>;
export default ChatSchema;