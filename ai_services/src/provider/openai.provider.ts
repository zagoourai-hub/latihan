import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';

@Injectable()
export class OpenAiProvider {
  private readonly client: OpenAI;

  constructor(private readonly configService: ConfigService) {
    const apiKey = this.configService.get<string>('OPENAI_API_KEY');

    if (!apiKey) {
      throw new InternalServerErrorException('OPENAI_API_KEY belum diatur');
    }

    this.client = new OpenAI({
      apiKey,
    });
  }

  async generateReply(message: string) {
    const response = await this.client.responses.create({
      model: this.configService.get<string>('OPENAI_MODEL') || 'gpt-5.2',
      instructions: 'Kamu adalah AI assistant yang membantu programmer pemula.',
      input: message,
    });

    return response.output_text;
  }
}
