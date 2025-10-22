import {Order} from '@logistic/order/Domain/Order';
import {OrderRepository} from '@logistic/order/Domain/OrderRepository';
import {OrderId} from '@logistic/order/Domain/ValueObject/OrderId';
import {OrderStatus} from '@logistic/order/Domain/ValueObject/OrderStatus';
import {NotFoundError} from '@shared/Domain/Error/NotFoundError';

export class OrderUpdater {
    constructor(private readonly orderRepository: OrderRepository) {}
    async execute(orderId: OrderId, orderStatus: OrderStatus): Promise<void> {
        const order = await this.orderRepository.find(orderId);
        if (!order) {
            throw NotFoundError.withText('Order not found');
        }
        Order.update(
            order.id,
            orderStatus,
            order.trackingNumber,
            order.labelUrl,
            order.shippingProviderId,
            order.shippingProvider,
            order.address,
            order.country,
            order.createdAt,
        );
        await this.orderRepository.update(order.id, order);
    }
}
