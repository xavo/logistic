import {Query} from './Query';
export interface QueryBus {
    dispatch(query: Query): Promise<void>;
}
