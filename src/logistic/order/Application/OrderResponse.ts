import {Order} from '../Domain/Order';

export type OrderEntityResponse = {
    label_url: string;
    created_at: string;
};

export class OrderResponse {
    constructor(readonly order: Order) {}
    static from(order: Order): OrderResponse {
        return new OrderResponse(order);
    }
    public json(): OrderEntityResponse {
        const primitives = this.order.toPrimitives();
        return {
            label_url: primitives.labelUrl,
            created_at: primitives?.createdAt,
        };
    }
}
