import {PrismaBaseRepository} from '@shared/Infrastructure/Persistence/prisma/PrismaBaseRepository';
import {Order} from '../Domain/Order';
import {OrderRepository} from '../Domain/OrderRepository';
import {ShippingProviderModel} from './ShipingProviderPrismaRepository';

export interface OrderModel {
    id: string;
    status: string;
    trackingNumber: string;
    shippingProviderId: string;
    shippingProvider: ShippingProviderModel;
    createdAt: string;
    updatedAt?: string;
}
export class OrderPrismaRepository
    extends PrismaBaseRepository<Order>
    implements OrderRepository {}
