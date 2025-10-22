import {Inject, Injectable} from '@nestjs/common';
import {sqsMessageProcessor} from './sqsMessageProcessor';
import {DomainEvent} from '@shared/Domain/DomainEvent';

@Injectable()
export class sqsWorker {
    constructor(
        @Inject(sqsMessageProcessor)
        private readonly processor: sqsMessageProcessor,
    ) {}
    async process(event: DomainEvent) {
        await this.processor.process(event);
    }
}
