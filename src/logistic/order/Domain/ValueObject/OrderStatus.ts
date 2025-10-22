import {EnumValueObject} from '@shared/Domain/ValueObject/EnumValueObject';

enum OrderEnum {
    PENDING = 'pending',
    PROCESSING = 'processing',
    SHIPPED = 'shipped',
    DELIVERED = 'delivered',
    CANCELLED = 'cancelled',
}

export class OrderStatus extends EnumValueObject<OrderEnum> {
    constructor(value: string) {
        super(value as OrderEnum, Object.values(OrderEnum));
    }
    static pending(): OrderStatus {
        return new OrderStatus(OrderEnum.PENDING);
    }
    static processing(): OrderStatus {
        return new OrderStatus(OrderEnum.PROCESSING);
    }
    static shipped(): OrderStatus {
        return new OrderStatus(OrderEnum.SHIPPED);
    }
    static delivered(): OrderStatus {
        return new OrderStatus(OrderEnum.DELIVERED);
    }
    static cancelled(): OrderStatus {
        return new OrderStatus(OrderEnum.CANCELLED);
    }
}
