import {QueryHandlersInformation} from './QueryHandlersInformation';
import {Query} from '@shared/Domain/Query';
import {QueryBus} from '@shared/Domain/QueryBus';

export class InMemoryQueryBus implements QueryBus {
    constructor(readonly queryHandlersInformation: QueryHandlersInformation) {}

    dispatch(query: Query): Promise<void> {
        const handler = this.queryHandlersInformation.search(query);

        return handler.handle(query);
    }
}
