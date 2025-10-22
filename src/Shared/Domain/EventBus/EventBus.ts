import {DomainEvent} from '../DomainEvent';
import {EventConsumer} from './EventConsumer';

export interface EventBus {
    publish(events: Array<DomainEvent>): Promise<void>;

    addSubscribers(consumers: Array<EventConsumer>): void;

    start(): Promise<void>;
}
