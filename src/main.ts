import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ✅ Validação global (OBRIGATÓRIO)
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // remove campos extras
      forbidNonWhitelisted: true, // erro se enviar campo não permitido
      transform: true, // converte tipos automaticamente
    }),
  );

  // ✅ Prefixo global (opcional, mas recomendado)
  app.setGlobalPrefix('api');

  // ✅ Configuração do Swagger
  const config = new DocumentBuilder()
    .setTitle('Cinema API')
    .setDescription('API para gerenciamento de cinema (NestJS + Prisma)')
    .setVersion('1.0')
    .addTag('generos')
    .addTag('filmes')
    .addTag('salas')
    .addTag('sessoes')
    .addTag('ingressos')
    .addTag('pedidos')
    .addTag('lanches')
    .build();

  const document = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup('api/docs', app, document);

  // ✅ Start da aplicação
  await app.listen(3000);

  console.log('🚀 Server rodando em: http://localhost:3000/api');
  console.log('📚 Swagger em: http://localhost:3000/api/docs');
}

bootstrap();
