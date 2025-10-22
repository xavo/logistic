import {Inject, Injectable} from '@nestjs/common';
import {DomainEvent} from '@shared/Domain/DomainEvent';
import {EventConsumer} from '@shared/Domain/EventBus/EventConsumer';
import {Logger} from '@shared/Domain/Logger';

@Injectable()
export class sqsMessageProcessor {
    constructor(
        @Inject('EventConsumers') private readonly consumers: EventConsumer[],
        @Inject('Logger') public readonly logger: Logger,
    ) {}

    async process(event: DomainEvent) {
        const consumer = this.consumers.find(
            (c: EventConsumer) => event.eventName === c.consumeTo().EVENT_NAME,
        );

        if (!consumer) {
            this.logger.info(
                `No se encontró un consumer para el evento: ${event.eventName}`,
            );
            return;
        }
        await consumer.handle(consumer.consumeTo().fromPrimitives(event));
    }
}
