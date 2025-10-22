import {Query} from '@shared/Domain/Query';

export interface OrderFinderQueryProps {
    orderId: string;
}

export class OrderFinderQuery extends Query {
    static readonly QUERY_NAME = 'order.finder';
    constructor(readonly orderId: string) {
        super(OrderFinderQuery.QUERY_NAME, {orderId});
    }
    static fromPrimitives(primitives: OrderFinderQueryProps): OrderFinderQuery {
        return new OrderFinderQuery(primitives.orderId);
    }
}
