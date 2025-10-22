import 'source-map-support/register';
import * as dotenv from 'dotenv';
import {get} from 'env-var';
import {Server} from '@shared/Infrastructure/nestjs/server';
import {WinstonLogger} from '@shared/Infrastructure/WinstonLogger';
import {AppModule} from './app.module';

async function bootstrap() {
    dotenv.config(); // Load environment variables from .env file
    const port = get('NESTJS_PORT').default(3000).asPortNumber();
    const logger = new WinstonLogger();
    const app = new Server(port, logger, AppModule);
    await app.start();
}

void bootstrap();
