import {get} from 'env-var';

export abstract class Consumer {
    protected polling: boolean;
    protected waitTimeSeconds: number;
    protected numMaxMessages: number;
    constructor() {
        this.polling = true;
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

    abstract start(): Promise<void>;
}
