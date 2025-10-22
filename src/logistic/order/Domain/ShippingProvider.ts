import {Entity, EntityProps} from '@shared/Domain/Entity';
import {ShippingProviderId} from './ValueObject/ShipingProviderId';
import {ShippingProviderName} from './ValueObject/ShipingProviderName';
import {UpdatedAt} from './ValueObject/UpdatedAt';
import {CreatedAt} from './ValueObject/CreatedAt';
import {CostEurope} from './ValueObject/CostEurope';
import {CostWorldwide} from './ValueObject/costWorldwide';

export interface ShippingProviderProps extends EntityProps {
    name: string;
    costEurope: number;
    costWorldwide: number;
    createdAt: string;
    updatedAt?: string;
}

export class ShippingProvider extends Entity<ShippingProviderProps> {
    constructor(
        readonly id: ShippingProviderId,
        readonly name: ShippingProviderName,
        readonly costEurope: CostEurope,
        readonly costWorldwide: CostWorldwide,
        readonly createdAt: CreatedAt,
        readonly updatedAt?: UpdatedAt,
    ) {
        super(id);
    }
    static fromPrimitives(data: ShippingProviderProps): ShippingProvider {
        return new ShippingProvider(
            new ShippingProviderId(data.id),
            new ShippingProviderName(data.name),
            new CostEurope(data.costEurope),
            new CostWorldwide(data.costWorldwide),
            new CreatedAt(data.createdAt),
            data.updatedAt ? new UpdatedAt(data.updatedAt) : undefined,
        );
    }
    toPrimitives(): ShippingProviderProps {
        return {
            id: this.id.value,
            name: this.name.value,
            costEurope: this.costEurope.value,
            costWorldwide: this.costWorldwide.value,
            createdAt: this.createdAt.value,
            updatedAt: this.updatedAt?.value,
        };
    }
}
