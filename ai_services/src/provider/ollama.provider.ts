import {
  Injectable,
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { OllamaResponse } from './types/response';

@Injectable()
export class OllamaProvider {
  constructor(private readonly configService: ConfigService) {}

  async generateReply(message: string) {
    const baseUrl =
      this.configService.get<string>('OLLAMA_BASE_URL') ||
      'http://localhost:11434';

    const model =
      this.configService.get<string>('OLLAMA_MODEL') || 'qwen2.5:3b ';

    const response = await fetch(`${baseUrl}/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },

      body: JSON.stringify({
        model,
        stream: false,
        messages: [
          {
            role: 'system',
            content:
              'Kamu adalah AI assistant yang membantu programmer pemula.',
          },
          {
            role: 'user',
            content: message,
          },
        ],
      }),
    });

    const data = (await response.json()) as OllamaResponse;

    if (!response.ok) {
      throw new BadRequestException('Gagal memanggil Ollama');
    }

    if (!data?.message?.content) {
      throw new InternalServerErrorException('Response Ollama tidak valid');
    }

    return data.message.content;
  }
}
