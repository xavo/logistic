import {Command} from '@shared/Domain/Command';
import {CommandHandler} from '@shared/Domain/CommandHandler';
import {CommandNotRegisteredError} from '@shared/Domain/CommandNotRegisteredError';

export class CommandHandlersInformation {
    private commandHandlersMap?: Map<string, CommandHandler<Command>>;

    constructor(
        private readonly handlers: Array<CommandHandler<Command>> = [],
    ) {}

    public add(commandHandler: CommandHandler<Command>): void {
        this.handlers.push(commandHandler);
    }

    private formatHandlers(): Map<string, CommandHandler<Command>> {
        const handlersMap = new Map<string, CommandHandler<Command>>();
        this.handlers.forEach((commandHandler) => {
            handlersMap.set(
                commandHandler.subscribedTo().COMMAND_NAME,
                commandHandler,
            );
        });

        return handlersMap;
    }

    public search(command: Command): CommandHandler<Command> {
        if (!this.commandHandlersMap) {
            this.commandHandlersMap = this.formatHandlers();
        }

        const commandHandler = this.commandHandlersMap.get(command.commandName);

        if (!commandHandler) {
            throw new CommandNotRegisteredError(command);
        }

        return commandHandler;
    }
}
