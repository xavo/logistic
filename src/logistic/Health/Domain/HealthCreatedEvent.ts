import {DomainEvent} from '@shared/Domain/DomainEvent';
import {Id} from './Id';

export class HealthCreatedEvent extends DomainEvent {
    static readonly EVENT_NAME = 'health.created';
    constructor(readonly healthId: Id) {
        super(
            HealthCreatedEvent.EVENT_NAME,
            healthId.value,
            {
                name: 'Test health',
            },

            healthId.value,
            new Date(),
        );
    }
}
