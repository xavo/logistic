import {SQSClient} from '@aws-sdk/client-sqs';
import {sqsCredentials} from './sqsCredentials';

export class sqsConnector {
    static create(): SQSClient {
        return new SQSClient(sqsCredentials.create());
    }
}
