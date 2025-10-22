import {PrismaBaseRepository} from '@shared/Infrastructure/Persistence/prisma/PrismaBaseRepository';
import {ShippingProvider} from '../Domain/ShippingProvider';
import {ShippingProviderRepository} from '../Domain/ShippingProviderRepository';
import {Country} from '../Domain/ValueObject/Country';
import {Criteria} from '@shared/Domain/Criteria/Criteria';
import {Filters} from '@shared/Domain/Criteria/Filters';
import {OrderBy} from '@shared/Domain/Criteria/OrderBy';
import {Order} from '@shared/Domain/Criteria/Order';
import {OrderType, OrderTypes} from '@shared/Domain/Criteria/OrderType';

export interface ShippingProviderModel {
    id: string;
    name: string;
    cost_europe: number;
    cost_worldwide: number;
    created_at: string;
    updated_at?: string;
}

export class ShipingProviderPrismaRepository
    extends PrismaBaseRepository<ShippingProvider>
    implements ShippingProviderRepository
{
    async findByBestCost(country: Country): Promise<ShippingProvider | null> {
        let orderBy = new Order(new OrderBy('cost_europe'), OrderType.asc());
        if (!country.isEurope()) {
            orderBy = new Order(new OrderBy('cost_worldwide'), OrderType.asc());
        }

        const shippingProvider = await this.findByCriteria(
            new Criteria(Filters.none(), orderBy),
        );

        return shippingProvider;
    }
}
