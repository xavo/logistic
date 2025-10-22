import {Injectable} from '@nestjs/common';
import {CommandHandler} from '@shared/Domain/CommandHandler';
import {CommandClass} from '@shared/Domain/Command';
import {OrderUpdaterCommand} from './OrderUpdaterCommand';
import {OrderUpdater} from './OrderUpdater';
import {OrderId} from '@logistic/order/Domain/ValueObject/OrderId';
import {OrderStatus} from '@logistic/order/Domain/ValueObject/OrderStatus';
@Injectable()
export class OrderUpdaterCommandHandler
    implements CommandHandler<OrderUpdaterCommand>
{
    constructor(private readonly orderUpdater: OrderUpdater) {}
    subscribedTo(): CommandClass<OrderUpdaterCommand> {
        return OrderUpdaterCommand;
    }
    async handle(command: OrderUpdaterCommand): Promise<void> {
        await this.orderUpdater.execute(
            new OrderId(command.order_id),
            new OrderStatus(command.order_status),
        );
    }
}
