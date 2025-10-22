import {DomainEvent, DomainEventPrimitives} from '@shared/Domain/DomainEvent';
import {OrderId} from './ValueObject/OrderId';
import {Address} from './ValueObject/Address';
import {ShippingProviderId} from './ValueObject/ShipingProviderId';
import {Country} from './ValueObject/Country';
import {OrderStatus} from './ValueObject/OrderStatus';
import {TrackingNumber} from './ValueObject/TrackingNumber';
import {CreatedAt} from './ValueObject/CreatedAt';
import {LabelUrl} from './ValueObject/LabelUrl';
import {UpdatedAt} from './ValueObject/UpdatedAt';

type OrderUpdaterEventPayload = {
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

export class OrderUpdaterEvent extends DomainEvent<OrderUpdaterEventPayload> {
    static readonly EVENT_NAME = `${DomainEvent.DOMAIN_EVENT}.order.update`;

    constructor(
        readonly id: OrderId,
        readonly trackingNumber: TrackingNumber,
        readonly labelUrl: LabelUrl,
        readonly address: Address,
        readonly country: Country,
        readonly shippingProviderId: ShippingProviderId,
        readonly status: OrderStatus,
        readonly createdAt: CreatedAt,
        readonly updatedAt: UpdatedAt,
    ) {
        super(
            OrderUpdaterEvent.EVENT_NAME,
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
                updated_at: updatedAt.toString(),
            },
            undefined,
            new Date(updatedAt?.value),
        );
    }

    static fromPrimitives(
        primitives: DomainEventPrimitives<OrderUpdaterEventPayload>,
    ): OrderUpdaterEvent {
        const {payload} = primitives;
        if (!payload) {
            throw new Error('Payload is needed');
        }

        return new OrderUpdaterEvent(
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
