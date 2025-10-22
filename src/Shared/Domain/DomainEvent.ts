import {IPrimitive} from './Primitive';
import {UuidValueObject} from './ValueObject/UuidValueObject';

export interface DomainEventPayload extends IPrimitive {}
export type DomainEventPrimitives<T = DomainEventPayload> = {
    eventName: string;
    eventId: string;
    aggregateId: string;
    occurredOn: string;
    payload: T | null;
};
export abstract class DomainEvent<
    T extends DomainEventPayload = DomainEventPayload,
> {
    public static readonly DOMAIN_EVENT = 'logistic.v1';

    static EVENT_NAME: string;

    readonly aggregateId: string;

    readonly eventId: string;

    readonly occurredOn: Date;

    readonly eventName: string;

    readonly payload: T;

    constructor(
        eventName: string,
        aggregateId: string,
        payload: T,
        eventId?: string,
        occurredOn?: Date,
    ) {
        this.aggregateId = aggregateId;
        this.eventId = eventId || UuidValueObject.create().value;
        this.occurredOn = occurredOn || new Date();
        this.eventName = eventName;
        this.payload = payload;
    }

    public toPrimitives(): DomainEventPrimitives {
        return {
            eventName: this.eventName,
            eventId: this.eventId,
            aggregateId: this.aggregateId,
            occurredOn: this.occurredOn.toISOString(),
            payload: this.payload,
        };
    }
}
export type DomainEventClass<T extends DomainEvent = DomainEvent> = {
    EVENT_NAME: string;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    fromPrimitives: (primitives: any) => T;
};
