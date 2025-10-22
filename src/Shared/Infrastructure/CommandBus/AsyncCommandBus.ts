import {Command} from '@shared/Domain/Command';
import {CommandBus} from '@shared/Domain/CommandBus';
import {sender} from '../EventBus/sender';

export class AsyncCommandBus implements CommandBus {
    constructor(private readonly sender: sender) {}
    async dispatch(command: Command): Promise<void> {
        await this.sender.send(JSON.stringify(command));
    }
}
