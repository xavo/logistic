import {InvalidArgumentError} from '@shared/Domain/Error/InvalidArgumentError';
import {ValueObject} from './ValueObject';

export abstract class BooleanValueObject extends ValueObject<boolean> {
    validate() {
        if (typeof this.value !== 'boolean') {
            throw InvalidArgumentError.withText(
                `${this.constructor.name}: invalid value type`,
            );
        }
    }

    toString(): string {
        return String(this.value);
    }
}
