import { NestFactory } from '@nestjs/core';

import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

import { AppModule } from './app.module';
import { ZodValidationPipe } from 'nestjs-zod';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: 'http://localhost:3001',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    credentials: true,
  });
  app.useGlobalPipes(new ZodValidationPipe());
  /**
   * Swagger Config
   */
  const config = new DocumentBuilder()
    .setTitle('AI Services API')
    .setDescription('Documentation AI Chat API')
    .setVersion('1.0')
    .addTag('Chat')
    .build();

  /**
   * Swagger Document
   */
  const document = SwaggerModule.createDocument(app, config);

  /**
   * Swagger Endpoint
   */
  SwaggerModule.setup('api', app, document);

  await app.listen(3000);
}

bootstrap();
