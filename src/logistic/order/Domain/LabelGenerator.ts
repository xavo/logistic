import {Label} from './Label';
import {ShippingProvider} from './ShippingProvider';

export interface LabelGenerator {
    generate(shippingProvider: ShippingProvider): Promise<Label>;
}
