import {DomainEvent} from './DomainEvent';

export interface EventEmitter {
    emit(events: DomainEvent[]): Promise<void>;
}
