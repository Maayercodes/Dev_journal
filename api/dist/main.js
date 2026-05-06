"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.enableCors({
        origin: process.env.CORS_ORIGIN?.split(',') ?? [
            'http://localhost:3000',
            'http://127.0.0.1:3000',
        ],
        methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'Authorization'],
    });
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        transform: true,
        transformOptions: { enableImplicitConversion: true },
    }));
    const port = Number(process.env.PORT ?? 3001);
    try {
        await app.listen(port);
        common_1.Logger.log(`Listening on http://127.0.0.1:${port}`, 'Bootstrap');
    }
    catch (err) {
        const e = err;
        if (e?.code === 'EADDRINUSE') {
            const log = new common_1.Logger('Bootstrap');
            log.error(`Port ${port} is already in use (likely another api instance). ` +
                `Stop it, or set PORT in .env to a free port and update the web app NEXT_PUBLIC_API_URL.`);
            log.error('Windows (PowerShell): Get-NetTCPConnection -LocalPort ' +
                `${port} | Select-Object OwningProcess`);
            log.error('Then: Stop-Process -Id <PID> -Force');
            process.exit(1);
        }
        throw err;
    }
}
bootstrap();
//# sourceMappingURL=main.js.map