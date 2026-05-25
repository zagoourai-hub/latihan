import { ChatbotPayload, ChatbotResponse } from '@/features/types/chat';
import { chatbotResponse } from '@/lib/api';
import { useMutation } from '@tanstack/react-query';

export function useChatMutation() {
  return useMutation<ChatbotResponse, Error, ChatbotPayload>({
    mutationFn: (payload) => chatbotResponse(payload),
  });
}