import {Module} from '@nestjs/common';
import {Logger} from '@shared/Domain/Logger';
import {sqsConnection} from '@shared/Infrastructure/EventBus/SQS/sqsConnection';
import {sqsConnector} from '@shared/Infrastructure/EventBus/SQS/sqsConnector';
import {PrismaService} from '@shared/Infrastructure/Persistence/prisma/prisma.service';
import {WinstonLogger} from '@shared/Infrastructure/WinstonLogger';
import {get} from 'env-var';
import {eventBus} from '@shared/Infrastructure/EventBus/eventBus';
import {sender} from '@shared/Infrastructure/EventBus/sender';
import {sqsSender} from '@shared/Infrastructure/EventBus/SQS/sqsSender';
import {CommandHandlersInformation} from '@shared/Infrastructure/CommandBus/CommandHandlersInformation';
import {AsyncCommandBus} from '@shared/Infrastructure/CommandBus/AsyncCommandBus';
import {InMemoryQueryBus} from '@shared/Infrastructure/QueryBus/InMemoryQueryBus';
import {QueryHandlersInformation} from '@shared/Infrastructure/QueryBus/QueryHandlersInformation';
@Module({
    imports: [],
    providers: [
        {
            provide: WinstonLogger,
            useFactory: (): WinstonLogger => new WinstonLogger(),
        },
        {
            provide: 'Logger',
            useExisting: WinstonLogger,
        },
        {
            provide: PrismaService,
            useFactory: () => new PrismaService(),
        },
        // EventBus
        {
            provide: 'EventEmitter',
            useExisting: eventBus,
        },
        {
            provide: eventBus,
            useFactory: (senderSQS: sender) => new eventBus(senderSQS),

            inject: ['senderSQS'],
        },
        {
            provide: 'senderSQS',
            useFactory: (logger: Logger): sender =>
                new sqsSender(sqsConnector.create(), logger),
            inject: ['Logger'],
        },
        {
            provide: sqsConnection,
            useFactory: (): sqsConnection =>
                new sqsConnection(
                    sqsConnector.create(),
                    get('SQS_QUEUE').required().asString(),
                    get('SQS_QUEUE_URL').required().asString(),
                ),
        },
        // CommandBus & QueryBus
        {
            provide: 'CommandBus',
            useExisting: AsyncCommandBus,
        },
        {
            provide: AsyncCommandBus,
            useFactory: (sender: sender) => new AsyncCommandBus(sender),
            inject: ['senderSQS'],
        },
        {
            provide: 'QueryBus',
            useFactory: (queryHandlersInformation: QueryHandlersInformation) =>
                new InMemoryQueryBus(queryHandlersInformation),
            inject: [QueryHandlersInformation],
        },
        {
            provide: CommandHandlersInformation,
            useFactory: () => new CommandHandlersInformation(),
        },
        CommandHandlersInformation,
        {
            provide: QueryHandlersInformation,
            useFactory: () => new QueryHandlersInformation(),
        },
        QueryHandlersInformation,
    ],
    exports: [
        'Logger',
        PrismaService,
        'EventEmitter',
        'senderSQS',
        sqsConnection,
        CommandHandlersInformation,
    ],
})
export class CommonModule {}
