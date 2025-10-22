import {OrderCreatorAdapter} from '@logistic/order/Application/creator/OrderCreatorAdapter';
import {OrderCreatorProps} from '@logistic/order/Application/creator/OrderCreatorPort';
import {
    Body,
    Controller,
    Get,
    HttpCode,
    HttpStatus,
    Inject,
    Param,
    Patch,
    Query,
    Res,
} from '@nestjs/common';
import {Response} from 'express';
import {ApiController} from './api.controller';
import {OrderUpdaterCommand} from '@logistic/order/Application/updater/OrderUpdaterCommand';
import {Public} from './decorators/public.decorator';
import {CommandBus} from '@shared/Domain/CommandBus';
import {OrderFinderQuery} from '@logistic/order/Application/finder/OrderFinderQuery';
import {QueryBus} from '@shared/Domain/QueryBus';
@Controller('deliveries')
export class OrderController extends ApiController {
    constructor(
        private readonly orderCreator: OrderCreatorAdapter,
        @Inject('CommandBus') commandBus: CommandBus,
        @Inject('QueryBus') queryBus: QueryBus,
    ) {
        super(commandBus, queryBus);
    }
    async create(
        @Body() body: OrderCreatorProps,
        @Res() res: Response,
    ): Promise<Response> {
        const order = await this.orderCreator.process(body);
        return res.status(HttpStatus.CREATED).json(order.json());
    }
    @HttpCode(HttpStatus.ACCEPTED)
    @Public()
    @Patch('tracking')
    async update(
        @Query() body: {tracking_number: string; status: string},
    ): Promise<void> {
        await this.dispatch(
            new OrderUpdaterCommand(body.tracking_number, body.status),
        );
    }
    @HttpCode(HttpStatus.OK)
    @Get(':order_id/status')
    async get(
        @Param('order_id') order_id: string,
        @Res() res: Response,
    ): Promise<Response> {
        const order = await this.dispatchQuery(new OrderFinderQuery(order_id));
        return res.status(HttpStatus.OK).json(order.json());
    }
}
