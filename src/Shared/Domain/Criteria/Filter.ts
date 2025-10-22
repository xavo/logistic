import {Primitive} from '../Primitive';
import {FilterField} from './FilterField';
import {FilterOperator} from './FilterOperator';
import {LogicOperator} from './LogicOperator';

export class Filter {
    constructor(
        readonly field: FilterField,
        readonly operator: FilterOperator,
        readonly value: Primitive,
        readonly logicOperator: LogicOperator,
    ) {}

    static fromPrimitives({
        field,
        operator,
        value,
        logicOperator,
    }: {
        field: string;
        operator: string;
        value: Primitive;
        logicOperator?: string;
    }): Filter {
        return new Filter(
            new FilterField(field),
            FilterOperator.fromValue(operator),
            value,
            LogicOperator.fromValue(logicOperator || LogicOperator.And),
        );
    }
}
