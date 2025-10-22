import {LabelGenerator} from '@logistic/order/Domain/LabelGenerator';
import {Order} from '@logistic/order/Domain/Order';
import {OrderRepository} from '@logistic/order/Domain/OrderRepository';
import {ShippingProviderRepository} from '@logistic/order/Domain/ShippingProviderRepository';
import {Address} from '@logistic/order/Domain/ValueObject/Address';
import {Country} from '@logistic/order/Domain/ValueObject/Country';
import {OrderId} from '@logistic/order/Domain/ValueObject/OrderId';
import {Criteria} from '@shared/Domain/Criteria/Criteria';
import {FilterOperator} from '@shared/Domain/Criteria/FilterOperator';
import {Filters} from '@shared/Domain/Criteria/Filters';
import {DuplicateEntryError} from '@shared/Domain/Error/DuplicateEntryError';
import {NotFoundError} from '@shared/Domain/Error/NotFoundError';

export class OrderCreator {
    constructor(
        private readonly orderRepository: OrderRepository,
        private readonly shippingProviderRepository: ShippingProviderRepository,
        private readonly labelGenerator: LabelGenerator,
    ) {}
    async execute(
        id: OrderId,
        address: Address,
        country: Country,
    ): Promise<Order> {
        const existOrder = await this.orderRepository.count(
            new Criteria(
                Filters.fromPrimitives([
                    {
                        field: 'id',
                        operator: FilterOperator.Equal,
                        value: id.value,
                    },
                ]),
            ),
        );
        if (existOrder > 0) {
            throw DuplicateEntryError.withText(
                `Order already exists with id: ${id.value}`,
            );
        }
        const shippingProvider =
            await this.shippingProviderRepository.findByBestCost(country);
        if (!shippingProvider) {
            throw NotFoundError.withText(
                `Shipping provider not found for country: ${country.value}`,
            );
        }
        const label = await this.labelGenerator.generate(shippingProvider);

        const order = Order.create(
            id,
            label.id,
            label.labelUrl,
            address,
            country,
            shippingProvider,
        );
        await this.orderRepository.create(order);
        return order;
    }
}
