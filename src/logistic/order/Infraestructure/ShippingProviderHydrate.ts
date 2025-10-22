import {Hydrate} from '@shared/Domain/Hydrate';
import {ShippingProvider} from '../Domain/ShippingProvider';
import {ShippingProviderModel} from './ShipingProviderPrismaRepository';
import {ShippingProviderId} from '../Domain/ValueObject/ShipingProviderId';
import {ShippingProviderName} from '../Domain/ValueObject/ShipingProviderName';
import {CreatedAt} from '../Domain/ValueObject/CreatedAt';
import {UpdatedAt} from '../Domain/ValueObject/UpdatedAt';

export class ShippingProviderHydrate implements Hydrate<ShippingProvider> {
    toPrimitives(entity: ShippingProvider): ShippingProviderModel {
        return {
            id: entity.id.value,
            name: entity.name.value,
            createdAt: entity.createdAt.value,
            updatedAt: entity.updatedAt?.value,
        };
    }
    fromPrimitives(data: ShippingProviderModel): ShippingProvider {
        return new ShippingProvider(
            new ShippingProviderId(data.id),
            new ShippingProviderName(data.name),
            new CreatedAt(data.createdAt),
            data.updatedAt ? new UpdatedAt(data.updatedAt) : undefined,
        );
    }
}
