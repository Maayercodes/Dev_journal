import { AppService } from './app.service';
export declare class AppController {
    private readonly appService;
    constructor(appService: AppService);
    health(): {
        ok: boolean;
        service: string;
        message: string;
    };
}
