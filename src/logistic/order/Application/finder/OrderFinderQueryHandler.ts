import {QueryHandler} from '@shared/Domain/QueryHandler';
import {OrderFinderQuery} from './OrderFinderQuery';
import {QueryClass} from '@shared/Domain/Query';
import {OrderId} from '@logistic/order/Domain/ValueObject/OrderId';
import {OrderResponse} from '../OrderResponse';
import {OrderFinder} from './OrderFinder';

export class OrderFinderQueryHandler implements QueryHandler<OrderFinderQuery> {
    constructor(private readonly finder: OrderFinder) {}
    subscribedTo(): QueryClass<OrderFinderQuery> {
        return OrderFinderQuery;
    }
    async handle(query: OrderFinderQuery): Promise<OrderResponse> {
        const order = await this.finder.execute(new OrderId(query.orderId));
        return OrderResponse.from(order);
    }
}
