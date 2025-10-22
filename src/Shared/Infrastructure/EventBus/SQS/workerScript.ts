// import {NestFactory} from '@nestjs/core';
// import {parentPort, workerData} from 'node:worker_threads';
// import {Message} from '@aws-sdk/client-sqs';
// import {sqsWorker} from './sqsWorker';
// import {WorkerModule} from 'apps/worker.module';

async function bootstrap() {
    //     const app = await NestFactory.createApplicationContext(WorkerModule);
    //     const worker = app.get(sqsWorker);
    //     try {
    //         await worker.process(workerData as Message);
    //         parentPort?.postMessage('done');
    //     } catch {
    //         parentPort?.postMessage('error');
    //     } finally {
    //         await app.close();
    //     }
    // }
}
bootstrap();
