import {
    Controller,
    Get,
    HttpCode,
    HttpStatus,
    Inject,
    Res,
} from '@nestjs/common';
import {Response} from 'express';
import {Public} from 'apps/decorators/public.decorator';
import {HealthAdapter} from 'src/logistic/Health/Application/HealthAdapter';

@Controller()
export class HealthController {
    constructor(@Inject(HealthAdapter) readonly adapter: HealthAdapter) {}

    @Public()
    @Get('/health')
    @HttpCode(HttpStatus.OK)
    async health(@Res() res: Response) {
        await this.adapter.process();
        return res.json({status: true});
    }

    @Get('/health-private')
    @HttpCode(HttpStatus.OK)
    async healthPrivate(@Res() res: Response) {
        await this.adapter.process();
        return res.json({status: true});
    }
}
