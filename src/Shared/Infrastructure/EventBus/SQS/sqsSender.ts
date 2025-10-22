import {from} from 'env-var';
import {sender} from '../sender';
import {SendMessageCommand, SQSClient} from '@aws-sdk/client-sqs';
import {Logger} from '@shared/Domain/Logger';
export class sqsSender extends sender {
    constructor(
        private readonly connection: SQSClient,
        private readonly logger: Logger,
    ) {
        super();
    }
    async send(message: string): Promise<string> {
        const env = from(process.env, {});
        const queue_url = env.get('SQS_QUEUE_URL').required().asString();
        const queue = env.get('SQS_QUEUE').required().asString();
        const params = {
            QueueUrl: queue_url + queue,
            MessageBody: message,
        };

        const command = new SendMessageCommand(params);
        const response = await this.connection.send(command);
        const id = response.MessageId ?? 'no-id';
        this.logger.info(`Mensaje enviado a SQS con ID: ${id}`);
        return id;
    }
}
