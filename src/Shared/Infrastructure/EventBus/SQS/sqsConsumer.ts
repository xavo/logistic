import {
    Message as SqsMessage,
    ReceiveMessageCommand,
} from '@aws-sdk/client-sqs';
import {sqsConnection} from './sqsConnection';
import {Logger} from '@shared/Domain/Logger';
import {Inject, Injectable} from '@nestjs/common';
import {EventConsumer} from '@shared/Domain/EventBus/EventConsumer';
import {DomainEvent} from '@shared/Domain/DomainEvent';
import {sqsMessageProcessor} from './sqsMessageProcessor';
import {Consumer} from '../Consumer';
import {Message} from './Message';
import {Command} from '@shared/Domain/Command';
import {CommandHandlersInformation} from '@shared/Infrastructure/CommandBus/CommandHandlersInformation';

@Injectable()
export class SqsConsumer extends Consumer {
    constructor(
        @Inject(sqsConnection) private readonly connection: sqsConnection,
        @Inject('Logger') private readonly logger: Logger,
        @Inject('EventConsumers') private readonly consumers: EventConsumer[],
        @Inject(CommandHandlersInformation)
        private readonly commandHandlersInformation: CommandHandlersInformation,
        @Inject(sqsMessageProcessor)
        private readonly processor: sqsMessageProcessor,
    ) {
        super();
    }
    async start(): Promise<void> {
        this.logger.info('Iniciando polling de mensajes de SQS...');
        const receiveMessage = this.receiveMessage();
        while (this.polling) {
            try {
                const response =
                    await this.connection.sendReciveCommand(receiveMessage);
                const messages = response.Messages;

                if (!messages) {
                    continue;
                }
                for (const msg of messages) {
                    const message = Message.create(msg);
                    if (!message) {
                        continue;
                    }
                    if (!this.hasConsumer(message)) {
                        await this.connection.ack(msg);
                        continue;
                    }
                    await this.processMessage(message, msg);
                }
            } catch (error) {
                this.logger.error('Error al recibir mensajes de SQS', error);
            }
        }
    }
    private hasConsumer(message: Message): boolean {
        const event = message.event();
        if (event) {
            return this.hasEventConsumer(event);
        }
        const command = message.command();
        if (command) {
            return this.hasCommand(command);
        }
        return false;
    }
    private hasEventConsumer(event: DomainEvent): boolean {
        return this.consumers.some(
            (consumer: EventConsumer) =>
                consumer.consumeTo().EVENT_NAME === event.eventName,
        );
    }
    private hasCommand(command: Command): boolean {
        try {
            this.commandHandlersInformation.search(command);
            return true;
        } catch {
            this.logger.error('El command no esta registrado', command);

            return false;
        }
    }
    private async processMessage(
        message: Message,
        messageSqs: SqsMessage,
    ): Promise<void> {
        const event = message.event();
        const command = message.command();
        try {
            if (event) {
                await this.processMessageEvent(event);
            }
            if (command) {
                await this.processMessageCommand(command);
            }
            this.logger.info(
                `Mensaje procesado correctamente con ID: ${messageSqs.MessageId}`,
            );
            await this.connection.ack(messageSqs);
        } catch (error) {
            this.logger.error('Error al procesar el mensaje', error);
        }
    }
    private async processMessageCommand(command: Command): Promise<void> {
        const commandHandler = this.commandHandlersInformation.search(command);
        await commandHandler.handle(command);
    }
    private async processMessageEvent(event: DomainEvent): Promise<void> {
        await this.processor.process(event);
    }

    private receiveMessage(): ReceiveMessageCommand {
        const MaxNumberOfMessages = this.numMaxMessages;
        const WaitTimeSeconds = this.waitTimeSeconds;

        return new ReceiveMessageCommand({
            QueueUrl: this.connection.queue,
            MaxNumberOfMessages, // Número máximo de mensajes a recibir
            WaitTimeSeconds, // Long polling para reducir costo
        });
    }
}
