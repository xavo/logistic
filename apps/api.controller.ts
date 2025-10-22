import {Controller, Inject, Injectable} from '@nestjs/common';
import {Command} from '@shared/Domain/Command';
import {CommandBus} from '@shared/Domain/CommandBus';
import {Query} from '@shared/Domain/Query';
import {QueryBus} from '@shared/Domain/QueryBus';

@Controller()
@Injectable()
export abstract class ApiController {
    constructor(
        @Inject('CommandBus') private commandBus: CommandBus,
        @Inject('QueryBus') private queryBus: QueryBus,
    ) {}

    async dispatch(command: Command): Promise<void> {
        await this.commandBus.dispatch(command);
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    async dispatchQuery(query: Query): Promise<any> {
        return await this.queryBus.dispatch(query);
    }
}
