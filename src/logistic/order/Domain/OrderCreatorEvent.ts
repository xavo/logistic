import {DomainEvent, DomainEventPrimitives} from '@shared/Domain/DomainEvent';
import {OrderId} from './ValueObject/OrderId';
import {Address} from './ValueObject/Address';
import {ShippingProviderId} from './ValueObject/ShipingProviderId';
import {Country} from './ValueObject/Country';
import {OrderStatus} from './ValueObject/OrderStatus';
import {TrackingNumber} from './ValueObject/TrackingNumber';
import {CreatedAt} from './ValueObject/CreatedAt';
import {LabelUrl} from './ValueObject/LabelUrl';

type OrderCreatorEventPayload = {
    id: string;
    address: string;
    country: string;
    label_url: string;
    shipping_provider_id: string;
    status: string;
    created_at: string;
    tracking_number: string;
    updated_at?: string;
};

export class OrderCreatorEvent extends DomainEvent<OrderCreatorEventPayload> {
    static readonly EVENT_NAME = `${DomainEvent.DOMAIN_EVENT}.order.creator`;

    constructor(
        readonly id: OrderId,
        readonly trackingNumber: TrackingNumber,
        readonly labelUrl: LabelUrl,
        readonly address: Address,
        readonly country: Country,
        readonly shippingProviderId: ShippingProviderId,
        readonly status: OrderStatus,
        readonly createdAt: CreatedAt,
    ) {
        super(
            OrderCreatorEvent.EVENT_NAME,
            id.toString(),
            {
                id: id.value,
                address: address.value,
                country: country.value,
                shipping_provider_id: shippingProviderId.value,
                status: status.value,
                created_at: createdAt.toString(),
                tracking_number: trackingNumber.value,
                label_url: labelUrl.value,
            },
            undefined,
            new Date(createdAt?.value),
        );
    }

    static fromPrimitives(
        primitives: DomainEventPrimitives<OrderCreatorEventPayload>,
    ): OrderCreatorEvent {
        const {payload} = primitives;
        if (!payload) {
            throw new Error('Payload is needed');
        }

        return new OrderCreatorEvent(
            new OrderId(primitives.aggregateId),
            new TrackingNumber(payload.tracking_number),
            new LabelUrl(payload.label_url),
            new Address(payload.address),
            new Country(payload.country),
            new ShippingProviderId(payload.shipping_provider_id),
            new OrderStatus(payload.status),
            new CreatedAt(payload.created_at),
        );
    }
}
