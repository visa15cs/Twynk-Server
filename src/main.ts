import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { AllExceptionsFilter } from './shared/exception-filters';
import { TokenExpiryInterceptor } from './shared/interceptor';
import mongoose from 'mongoose';
import { join } from 'path';
import * as express from 'express';


async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await mongoose.connect(process.env.MONGO_URI);
  console.log('✅ MongoDB connected');
  app.setGlobalPrefix('api');
  app.useGlobalFilters(new AllExceptionsFilter());
  app.useGlobalInterceptors(new TokenExpiryInterceptor());
  app.enableCors({
    origin: 'http://localhost:4200', // Angular dev server
    credentials: true, // agar cookies ya auth headers bhejne hain
  });
  app.use('/static/avatars', express.static(join(process.cwd(), 'uploads/avatars')));
  app.use('/static/backgrounds', express.static(join(process.cwd(), 'uploads/backgrounds')));

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
