import {Label} from '../Domain/Label';
import {LabelGenerator as ContractLabelGenerator} from '../Domain/LabelGenerator';
import {ShippingProvider} from '../Domain/ShippingProvider';
import {CreatedAt} from '../Domain/ValueObject/CreatedAt';
import {LabelUrl} from '../Domain/ValueObject/LabelUrl';
import {TrackingNumber} from '../Domain/ValueObject/TrackingNumber';

export class LabelGenerator implements ContractLabelGenerator {
    async generate(shippingProvider: ShippingProvider): Promise<Label> {
        switch (shippingProvider.name.value) {
            case 'NRW': {
                return this.labelFromNRW();
            }
            case 'TLS': {
                return this.labelFromTLS();
            }
            default: {
                throw new Error('Shipping provider not supported');
            }
        }
    }
    async labelFromNRW(): Promise<Label> {
        return new Label(
            TrackingNumber.create(),
            new LabelUrl(
                'https://www.nrw.com/es-es/tracking/track-by-number.html?tracking-id=1234567890',
            ),
            CreatedAt.now(),
        );
    }
    async labelFromTLS(): Promise<Label> {
        return new Label(
            TrackingNumber.create(),
            new LabelUrl(
                'https://www.tls.com/es-es/tracking/track-by-number.html?tracking-id=1234567890',
            ),
            CreatedAt.now(),
        );
    }
}
