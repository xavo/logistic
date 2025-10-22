import {OrderId} from '@logistic/order/Domain/ValueObject/OrderId';
import {OrderRepository} from '@logistic/order/Domain/OrderRepository';
import {NotFoundError} from '@shared/Domain/Error/NotFoundError';
import {Order} from '@logistic/order/Domain/Order';

export class OrderFinder {
    constructor(private readonly orderRepository: OrderRepository) {}
    async execute(orderId: OrderId): Promise<Order> {
        const order = await this.orderRepository.find(orderId);
        if (!order) {
            throw NotFoundError.withText('Order not found');
        }
        return order;
    }
}
