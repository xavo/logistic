import {Module} from '@nestjs/common';
import {SqsConsumer} from '@shared/Infrastructure/EventBus/SQS/sqsConsumer';
import {sqsMessageProcessor} from '@shared/Infrastructure/EventBus/SQS/sqsMessageProcessor';
import {sqsWorker} from '@shared/Infrastructure/EventBus/SQS/sqsWorker';
import {imports} from './import';
@Module({
    imports,
    providers: [sqsMessageProcessor, SqsConsumer, sqsWorker],
})
export class AppModule {}
