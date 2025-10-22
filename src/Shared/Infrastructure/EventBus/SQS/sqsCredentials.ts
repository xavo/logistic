import {get} from 'env-var';

const region = get('AWS_REGION').required().asString();
const accessKeyId = get('AWS_ACCESS_KEY_ID').asString();
const secretKey = get('AWS_SECRET_ACCESS_KEY').asString();
const url = get('SQS_QUEUE_URL').asString();

type Credentials = {
    region: string;
    credentials?: {
        accessKeyId: string;
        secretAccessKey: string;
    };
    endpoint?: string;
    useQueueUrlAsEndpoint?: boolean;
};
export class sqsCredentials {
    static create(): Credentials {
        return accessKeyId === ''
            ? {region}
            : {
                  region,
                  credentials: {
                      accessKeyId: accessKeyId ?? '',
                      secretAccessKey: secretKey ?? '',
                  },
                  endpoint: url,
                  useQueueUrlAsEndpoint: true,
              };
    }
}
