import { Global, Module } from '@nestjs/common';
import { ChatService } from './chat.service';
import { ChatController } from './chat.controller';
import { OpenAiProvider } from 'src/provider/openai.provider';
import { OllamaProvider } from 'src/provider/ollama.provider';

@Global()
@Module({
  providers: [ChatService, OpenAiProvider, OllamaProvider],
  controllers: [ChatController],
})
export class ChatModule {}
