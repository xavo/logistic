import {UuidValueObject} from './ValueObject/UuidValueObject';
import {Entity, EntityProps} from './Entity';
import {DomainEvent} from './DomainEvent';

export abstract class AggregateRoot<T extends EntityProps> extends Entity<T> {
    private domainEvents: DomainEvent[] = [];

    get aggregateId(): UuidValueObject {
        return this.entityId;
    }

    get pullEvents(): DomainEvent[] {
        return this.domainEvents.splice(0, this.domainEvents.length);
    }

    protected addEvent(domainEvent: DomainEvent): void {
        this.domainEvents.push(domainEvent);
    }

    public clearEvents(): void {
        this.domainEvents.splice(0, this.domainEvents.length);
    }
}
