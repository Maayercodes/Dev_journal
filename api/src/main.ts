import { Logger, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: process.env.CORS_ORIGIN?.split(',') ?? [
      'http://localhost:3000',
      'http://127.0.0.1:3000',
    ],
    methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );
  const port = Number(process.env.PORT ?? 3001);
  try {
    await app.listen(port);
    Logger.log(`Listening on http://127.0.0.1:${port}`, 'Bootstrap');
  } catch (err: unknown) {
    const e = err as { code?: string };
    if (e?.code === 'EADDRINUSE') {
      const log = new Logger('Bootstrap');
      log.error(
        `Port ${port} is already in use (likely another api instance). ` +
          `Stop it, or set PORT in .env to a free port and update the web app NEXT_PUBLIC_API_URL.`,
      );
      log.error(
        'Windows (PowerShell): Get-NetTCPConnection -LocalPort ' +
          `${port} | Select-Object OwningProcess`,
      );
      log.error('Then: Stop-Process -Id <PID> -Force');
      process.exit(1);
    }
    throw err;
  }
}
bootstrap();
