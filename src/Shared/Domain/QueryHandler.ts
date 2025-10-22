import {Query, QueryClass} from './Query';

export interface QueryHandler<T extends Query> {
    subscribedTo(): QueryClass<T>;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    handle(query: T): Promise<any>;
}
