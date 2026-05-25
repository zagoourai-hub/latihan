import { createZodDto } from 'nestjs-zod';
import z from 'zod';

export const ChatSchema = z.object({
  message: z
    .string()
    .min(2, 'Pesan minimal 2 karakter')
    .max(1000, 'Pesan maksimal 1000 karakter'),
});

export class ChatbotDto extends createZodDto(ChatSchema) {}
