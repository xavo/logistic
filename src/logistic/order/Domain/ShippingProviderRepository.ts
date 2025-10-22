import {BaseRepository} from '@shared/Domain/Repository/BaseRepository';
import {ShippingProvider} from './ShippingProvider';
import {Country} from './ValueObject/Country';

export interface ShippingProviderRepository
    extends BaseRepository<ShippingProvider> {
    findByBestCost(country: Country): Promise<ShippingProvider | null>;
}
