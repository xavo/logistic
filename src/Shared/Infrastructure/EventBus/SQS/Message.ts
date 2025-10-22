import {DomainEvent} from '@shared/Domain/DomainEvent';
import {Message as SqsMessage} from '@aws-sdk/client-sqs';
import {Command} from '@shared/Domain/Command';
export class Message {
    private domainEvent: DomainEvent | undefined = undefined;
    private commandMessage: Command | undefined = undefined;
    constructor(public readonly message: string) {}
    static create(message: SqsMessage): Message | undefined {
        if (!message.Body) {
            return undefined;
        }
        return new Message(message.Body);
    }
    event(): DomainEvent | undefined {
        if (this.domainEvent) {
            return this.domainEvent;
        }
        let parseMessage = JSON.parse(this.message);
        if (parseMessage.Type === 'Notification') {
            parseMessage = JSON.parse(parseMessage.Message);
        }
        if (Array.isArray(parseMessage)) {
            parseMessage = parseMessage[0];
        }
        if (parseMessage.eventName) {
            this.domainEvent = parseMessage as DomainEvent;
        }
        return this.domainEvent;
    }
    command(): Command | undefined {
        if (this.commandMessage) {
            return this.commandMessage;
        }
        let parseMessage = JSON.parse(this.message);
        if (parseMessage.Type === 'Notification') {
            parseMessage = JSON.parse(parseMessage.Message);
        }
        if (parseMessage.commandName) {
            this.commandMessage = parseMessage as Command;
        }
        return this.commandMessage;
    }
}
