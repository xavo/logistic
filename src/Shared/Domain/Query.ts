import {IPrimitive} from './Primitive';
export interface QueryPayload extends IPrimitive {}

export type QueryPrimitives<T = QueryPayload> = {
    queryName: string;
    payload: T | null;
};
export abstract class Query<T extends QueryPayload = QueryPayload> {
    static readonly QUERY_PREFIX = 'logistic.v1.query';
    static QUERY_NAME: string;
    readonly payload: T;
    readonly queryName: string;
    constructor(queryName: string, payload: T) {
        this.queryName = queryName;
        this.payload = payload;
    }
}
export type QueryClass<T extends Query = Query> = {
    QUERY_NAME: string;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    fromPrimitives: (primitives: any) => T;
};
