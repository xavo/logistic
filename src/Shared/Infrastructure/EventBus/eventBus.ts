import {DomainEvent} from '@shared/Domain/DomainEvent';
import {EventEmitter} from '@shared/Domain/EventEmitter';
import {sender} from './sender';

export class eventBus implements EventEmitter {
    constructor(private readonly sender: sender) {}

    async emit(events: DomainEvent[]): Promise<void> {
        for (const event of events) {
            await this.sender.send(JSON.stringify(event));
        }
    }
}
