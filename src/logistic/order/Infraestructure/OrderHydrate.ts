import {Hydrate} from '@shared/Domain/Hydrate';
import {OrderModel} from './OrderPrismaRepository';
import {Order} from '../Domain/Order';

export class OrderHydrate implements Hydrate<Order> {
    toPrimitives(entity: Order): OrderModel {
        return {
            id: entity.id.value,
            status: entity.status.value,
            trackingNumber: entity.trackingNumber.value,
            shippingProviderId: entity.shippingProviderId.value,
            shippingProvider: entity.shippingProvider.toPrimitives(),
            createdAt: entity.createdAt.value,
            updatedAt: entity.updatedAt?.value,
        };
    }
    fromPrimitives(data: OrderModel): Order {
        return Order.fromPrimitives({
            id: data.id,
            status: data.status,
            trackingNumber: data.trackingNumber,
            shippingProviderId: data.shippingProviderId,
            shippingProvider: {
                id: data.shippingProvider.id,
                name: data.shippingProvider.name,
                createdAt: data.shippingProvider.createdAt,
                updatedAt: data.shippingProvider.updatedAt,
            },
            createdAt: data.createdAt,
            updatedAt: data.updatedAt,
        });
    }
}
