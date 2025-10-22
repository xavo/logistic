import {DomainEvent, DomainEventClass} from '../DomainEvent';

export interface EventConsumer<T extends DomainEvent = DomainEvent> {
    consumeTo(): DomainEventClass<T>;
    handle(event: T): void;
}
