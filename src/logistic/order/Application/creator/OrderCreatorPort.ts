import {OrderResponse} from '../OrderResponse';

export interface OrderCreatorProps {
    order_id: string;
    address: string;
    country: string;
}
export interface OrderCreatorPort {
    process(orderProps: OrderCreatorProps): Promise<OrderResponse>;
}
