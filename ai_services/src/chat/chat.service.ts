import { BadRequestException, Injectable } from '@nestjs/common';
import { ChatbotDto } from './dto/chat.dto';
import { ConfigService } from '@nestjs/config';
import { OllamaProvider } from 'src/provider/ollama.provider';
import { OpenAiProvider } from 'src/provider/openai.provider';

@Injectable()
export class ChatService {
  constructor(
    private readonly ollamaProvider: OllamaProvider,
    private readonly configService: ConfigService,
    private readonly openAiProvider: OpenAiProvider,
  ) {}

  async sendMessage(dto: ChatbotDto) {
    const message = dto.message;

    if (!message || message.trim() === '') {
      throw new Error('Pesan tidak boleh kosong');
    }

    const provider = this.configService.get<string>('ai.provider');

    const ollamamodel = this.configService.get<string>('ai.ollama.model');

    const openaimodel = this.configService.get<string>('ai.openai.model');

    let reply = '';

    if (provider === 'openai') {
      reply = await this.openAiProvider.generateReply(message);
    }

    if (provider === 'ollama') {
      reply = await this.ollamaProvider.generateReply(message);
    }

    if (!reply) {
      throw new BadRequestException('AI_PROVIDER tidak valid');
    }

    // Implementasikan logika untuk mengirim pesan ke model AI dan mendapatkan balasan
    // Contoh: menggunakan OpenAI API atau model AI lainnya
    return {
      message: message,
      reply,
      provider,
      model: provider === 'openai' ? openaimodel : ollamamodel,
    };
  }
}
