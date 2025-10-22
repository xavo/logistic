import {
    DeleteMessageCommand,
    Message,
    ReceiveMessageCommand,
    ReceiveMessageResult,
    SQSClient,
} from '@aws-sdk/client-sqs';

export class sqsConnection {
    constructor(
        private readonly client: SQSClient,
        private readonly Queue: string,
        private readonly queueUrl: string,
    ) {}
    get queue(): string {
        return this.queueUrl + this.Queue;
    }
    async sendReciveCommand(
        command: ReceiveMessageCommand,
    ): Promise<ReceiveMessageResult> {
        return await this.client.send(command);
    }
    async ack(message: Message) {
        try {
            const command = new DeleteMessageCommand({
                QueueUrl: this.queue,
                ReceiptHandle: message.ReceiptHandle,
            });
            await this.client.send(command);
        } catch {
            throw new Error(`No ack message ${message.MessageId}`);
        }
    }
}
