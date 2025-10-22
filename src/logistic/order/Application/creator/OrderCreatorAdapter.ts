import {OrderId} from '@logistic/order/Domain/ValueObject/OrderId';
import {OrderCreator} from './OrderCreator';
import {OrderCreatorPort, OrderCreatorProps} from './OrderCreatorPort';
import {Address} from '@logistic/order/Domain/ValueObject/Address';
import {Country} from '@logistic/order/Domain/ValueObject/Country';
import {OrderResponse} from '../OrderResponse';

export class OrderCreatorAdapter implements OrderCreatorPort {
    constructor(private readonly orderCreator: OrderCreator) {}
    async process(orderProps: OrderCreatorProps): Promise<OrderResponse> {
        const order = await this.orderCreator.execute(
            new OrderId(orderProps.order_id),
            new Address(orderProps.address),
            new Country(orderProps.country),
        );
        return OrderResponse.from(order);
    }
}
