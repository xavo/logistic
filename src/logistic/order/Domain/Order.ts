import {AggregateRoot} from '@shared/Domain/AggregateRoot';
import {EntityProps} from '@shared/Domain/Entity';
import {ShippingProvider, ShippingProviderProps} from './ShippingProvider';
import {OrderId} from './ValueObject/OrderId';
import {OrderStatus} from './ValueObject/OrderStatus';
import {TrackingNumber} from './ValueObject/TrackingNumber';
import {ShippingProviderId} from './ValueObject/ShipingProviderId';
import {CreatedAt} from './ValueObject/CreatedAt';
import {UpdatedAt} from './ValueObject/UpdatedAt';
import {Address} from './ValueObject/Address';
import {Country} from './ValueObject/Country';
import {OrderCreatorEvent} from './OrderCreatorEvent';
import {LabelUrl} from './ValueObject/LabelUrl';
import {OrderUpdaterEvent} from './OrderUpdaterEvent';

export interface OrderProps extends EntityProps {
    status: string;
    trackingNumber: string;
    labelUrl: string;
    shippingProviderId: string;
    shippingProvider: ShippingProviderProps;
    address: string;
    country: string;
    createdAt: string;
    updatedAt?: string;
}

export class Order extends AggregateRoot<OrderProps> {
    constructor(
        readonly id: OrderId,
        readonly status: OrderStatus,
        readonly trackingNumber: TrackingNumber,
        readonly labelUrl: LabelUrl,
        readonly shippingProviderId: ShippingProviderId,
        readonly shippingProvider: ShippingProvider,
        readonly address: Address,
        readonly country: Country,
        readonly createdAt: CreatedAt,
        readonly updatedAt?: UpdatedAt,
    ) {
        super(id);
    }
    static create(
        id: OrderId,
        trackingNumber: TrackingNumber,
        labelUrl: LabelUrl,
        address: Address,
        country: Country,
        shippingProvider: ShippingProvider,
    ): Order {
        const createdAt = CreatedAt.now();
        const order = new Order(
            id,
            OrderStatus.pending(),
            trackingNumber,
            labelUrl,
            shippingProvider.id,
            shippingProvider,
            address,
            country,
            createdAt,
        );
        order.addEvent(
            new OrderCreatorEvent(
                order.id,
                order.trackingNumber,
                order.labelUrl,
                order.address,
                order.country,
                order.shippingProvider.id,
                order.status,
                order.createdAt,
            ),
        );
        return order;
    }
    static update(
        orderId: OrderId,
        orderStatus: OrderStatus,
        trackingNumber: TrackingNumber,
        labelUrl: LabelUrl,
        shippingProviderId: ShippingProviderId,
        shippingProvider: ShippingProvider,
        address: Address,
        country: Country,
        createdAt: CreatedAt,
    ): Order {
        const updatedAt = UpdatedAt.now();
        const order = new Order(
            orderId,
            orderStatus,
            trackingNumber,
            labelUrl,
            shippingProviderId,
            shippingProvider,
            address,
            country,
            createdAt,
            updatedAt,
        );
        order.addEvent(
            new OrderUpdaterEvent(
                order.id,
                order.trackingNumber,
                order.labelUrl,
                order.address,
                order.country,
                order.shippingProviderId,
                order.status,
                order.createdAt,
                updatedAt,
            ),
        );
        return order;
    }
    toPrimitives(): OrderProps {
        return {
            id: this.id.value,
            status: this.status.value,
            trackingNumber: this.trackingNumber?.value,
            labelUrl: this.labelUrl.value,
            shippingProviderId: this.shippingProviderId.value,
            shippingProvider: this.shippingProvider.toPrimitives(),
            address: this.address.value,
            country: this.country.value,
            createdAt: this.createdAt.value,
            updatedAt: this.updatedAt?.value,
        };
    }
    static fromPrimitives(data: OrderProps): Order {
        return new Order(
            new OrderId(data.id),
            new OrderStatus(data.status),
            new TrackingNumber(data.trackingNumber),
            new LabelUrl(data.labelUrl),
            new ShippingProviderId(data.shippingProviderId),
            ShippingProvider.fromPrimitives(data.shippingProvider),
            new Address(data.address),
            new Country(data.country),
            new CreatedAt(data.createdAt),
            data.updatedAt ? new UpdatedAt(data.updatedAt) : undefined,
        );
    }
}
