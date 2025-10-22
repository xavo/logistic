import {Command, CommandPayload} from '@shared/Domain/Command';

interface OrderUpdaterCommandProps extends CommandPayload {
    order_id: string;
    order_status: string;
}

export class OrderUpdaterCommand extends Command<OrderUpdaterCommandProps> {
    static readonly COMMAND_NAME = 'order-updater-command';
    constructor(
        public readonly order_id: string,
        public readonly order_status: string,
    ) {
        super(OrderUpdaterCommand.COMMAND_NAME, {
            order_id,
            order_status,
        });
    }
    static fromPrimitives(
        primitives: OrderUpdaterCommandProps,
    ): OrderUpdaterCommand {
        return new OrderUpdaterCommand(
            primitives.order_id,
            primitives.order_status,
        );
    }
}
