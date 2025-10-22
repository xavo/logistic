import {Command, CommandClass} from './Command';

export interface CommandHandler<T extends Command> {
    subscribedTo(): CommandClass<T>;

    handle(command: T): Promise<void>;
}
