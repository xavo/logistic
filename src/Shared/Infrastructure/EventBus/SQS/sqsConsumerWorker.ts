import {Message, ReceiveMessageCommand} from '@aws-sdk/client-sqs';
import {sqsConnection} from './sqsConnection';
import {Logger} from '@shared/Domain/Logger';
import {Inject, Injectable} from '@nestjs/common';
import {get} from 'env-var';
import {Worker} from 'node:worker_threads';
import {EventConsumer} from '@shared/Domain/EventBus/EventConsumer';
import {DomainEvent} from '@shared/Domain/DomainEvent';

@Injectable()
export class SqsConsumerWorker {
    private polling: boolean;
    private activeWorkers: Set<Worker>;
    private maxWorkers: number;
    private waitTimeSeconds: number;
    private numMaxMessages: number;
    constructor(
        @Inject(sqsConnection) private readonly connection: sqsConnection,
        @Inject('Logger') private readonly logger: Logger,
        @Inject('EventConsumers') private readonly consumers: EventConsumer[],
    ) {
        this.polling = true;
        this.activeWorkers = new Set();
        this.maxWorkers = get('SQS_MAX_WORKERS').required().asInt();
        this.waitTimeSeconds = get('SQS_WAIT_TIME_SECONDS').required().asInt();
        this.numMaxMessages = get('SQS_NUM_MAX_MESSAGES').required().asInt();
    }
    onModuleInit() {
        this.start();
    }

    // Se detiene el polling al destruir el módulo
    onModuleDestroy() {
        this.polling = false;
    }

    async start(): Promise<void> {
        this.logger.info('Iniciando polling de mensajes de SQS...');
        const command = this.command();
        while (this.polling) {
            try {
                const response =
                    await this.connection.sendReciveCommand(command);
                const messages = response.Messages;

                if (!messages) {
                    continue;
                }
                for (const message of messages) {
                    const events = this.parseMessage(message);
                    if (!events) {
                        continue;
                    }
                    const activeWorkers = this.activeWorkersCount();
                    if (!this.hasConsumer(events)) {
                        await this.connection.ack(message);
                        continue;
                    }
                    if (activeWorkers > this.maxWorkers) {
                        continue;
                    }
                    await this.processMessage(events, message);
                }
            } catch (error) {
                this.logger.error('Error al recibir mensajes de SQS', error);
            }
        }
    }
    private parseMessage(message: Message): DomainEvent[] | undefined {
        if (!message.Body) {
            return undefined;
        }
        const parseMessage = JSON.parse(message.Body);
        if (parseMessage.Type === 'Notification') {
            return JSON.parse(parseMessage.Message);
        }
        return parseMessage;
    }
    private hasConsumer(event: DomainEvent[]): boolean {
        return event.some((eventMessage: DomainEvent) => {
            return this.consumers.some(
                (consumer: EventConsumer) =>
                    consumer.consumeTo().EVENT_NAME === eventMessage.eventName,
            );
        });
    }
    private async processMessage(
        events: DomainEvent[],
        message: Message,
    ): Promise<void> {
        const worker = new Worker(
            './src/Shared/Infrastructure/EventBus/SQS/workerScript.ts',
            {
                workerData: events,
                execArgv: [
                    '-r',
                    'ts-node/register',
                    '-r',
                    'tsconfig-paths/register',
                ],
            },
        );

        this.activeWorkers.add(worker);

        worker.on('message', async () => {
            await this.connection.ack(message);
            this.activeWorkers.delete(worker);
        });

        worker.on('error', (error) => {
            this.logger.error('Error en el worker', error);
            this.activeWorkers.delete(worker);
        });

        worker.on('exit', (code) => {
            if (code !== 0) {
                this.logger.error(`Worker stopped with exit code ${code}`);
            }
            this.activeWorkers.delete(worker);
        });
    }

    public activeWorkersCount(): number {
        return this.activeWorkers.size;
    }
    private command(): ReceiveMessageCommand {
        const MaxNumberOfMessages = this.numMaxMessages;
        const WaitTimeSeconds = this.waitTimeSeconds;

        return new ReceiveMessageCommand({
            QueueUrl: this.connection.queue,
            MaxNumberOfMessages, // Número máximo de mensajes a recibir
            WaitTimeSeconds, // Long polling para reducir costo
        });
    }
}
