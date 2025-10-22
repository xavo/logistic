import {Primitive} from '../Primitive';
import {Filters} from './Filters';
import {Order} from './Order';

export type CriteriaProps = {
    filters: Array<{
        field: string;
        operator: string;
        value: Primitive;
        logicOperator?: string;
    }>;
    order?: {orderBy: string; orderType: string};
    limit?: number;
    offset?: number;
};

export class Criteria {
    constructor(
        public readonly filters: Filters,
        public readonly order?: Order,
        public readonly limit?: number,
        public readonly offset?: number,
    ) {}

    public hasFilters(): boolean {
        return this.filters.length > 0;
    }

    static fromPrimitives(props: CriteriaProps): Criteria {
        return new Criteria(
            Filters.fromPrimitives(props.filters),
            props.order ? Order.fromPrimitives(props.order) : undefined,
            props.limit,
            props.offset,
        );
    }
}
