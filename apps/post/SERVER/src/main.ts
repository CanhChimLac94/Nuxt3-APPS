const CONFIG = require('dotenv').config();
import { NestFactory } from '@nestjs/core';
import { AppModule } from '@/app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  await app.listen(process.env.PORT || 8001);
}

// console.log("process.env.PORT: ", process.env.PORT);

bootstrap();
