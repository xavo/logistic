import {InvalidArgumentError} from '../Error/InvalidArgumentError';
import {EnumValueObject} from '../ValueObject/EnumValueObject';

export enum OrderTypes {
    ASC = 'asc',
    DESC = 'desc',
    NONE = 'none',
}

export class OrderType extends EnumValueObject<OrderTypes> {
    constructor(value: OrderTypes) {
        super(value, Object.values(OrderTypes));
    }

    static fromValue(value: string): OrderType {
        switch (value) {
            case String(OrderTypes.DESC): {
                return new OrderType(OrderTypes.DESC);
            }
            case String(OrderTypes.ASC): {
                return new OrderType(OrderTypes.ASC);
            }
            case String(OrderTypes.NONE): {
                return new OrderType(OrderTypes.NONE);
            }
            default: {
                throw InvalidArgumentError.withText(
                    `The order type ${value} is invalid`,
                );
            }
        }
    }

    public isNone(): boolean {
        return this.value === OrderTypes.NONE;
    }

    public isAsc(): boolean {
        return this.value === OrderTypes.ASC;
    }

    public static asc(): OrderType {
        return new OrderType(OrderTypes.ASC);
    }

    public static desc(): OrderType {
        return new OrderType(OrderTypes.DESC);
    }
}
