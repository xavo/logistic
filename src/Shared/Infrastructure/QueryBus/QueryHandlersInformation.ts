import {Query} from '@shared/Domain/Query';
import {QueryHandler} from '@shared/Domain/QueryHandler';
import {QueryNotRegisteredError} from '@shared/Domain/QueryNotRegisteredError';

export class QueryHandlersInformation {
    private queryHandlersMap?: Map<string, QueryHandler<Query>>;

    constructor(private readonly handlers: Array<QueryHandler<Query>> = []) {}

    public add(queryHandler: QueryHandler<Query>): void {
        this.handlers.push(queryHandler);
    }

    private formatHandlers(): Map<string, QueryHandler<Query>> {
        const handlersMap = new Map<string, QueryHandler<Query>>();
        this.handlers.forEach((queryHandler) => {
            handlersMap.set(
                queryHandler.subscribedTo().QUERY_NAME,
                queryHandler,
            );
        });

        return handlersMap;
    }

    public search(query: Query): QueryHandler<Query> {
        if (!this.queryHandlersMap) {
            this.queryHandlersMap = this.formatHandlers();
        }

        const queryHandler = this.queryHandlersMap.get(query.queryName);

        if (!queryHandler) {
            throw new QueryNotRegisteredError(query);
        }

        return queryHandler;
    }
}
