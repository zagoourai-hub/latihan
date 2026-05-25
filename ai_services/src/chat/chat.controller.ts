import { Body, Controller, Post } from '@nestjs/common';

import { ApiBody, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

import { ChatService } from './chat.service';
import { ChatbotDto } from './dto/chat.dto';

@ApiTags('Chat')
@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post('message')
  @ApiOperation({
    summary: 'Send message to AI',
  })
  @ApiBody({
    description: 'Chatbot message payload',
    type: ChatbotDto,
  })
  @ApiResponse({
    status: 201,
    description: 'Message sent successfully',
  })
  @ApiResponse({
    status: 400,
    description: 'Bad Request',
  })
  async sendMessage(@Body() dto: ChatbotDto) {
    return this.chatService.sendMessage(dto);
  }
}
