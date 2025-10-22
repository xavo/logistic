import {ValueObject} from '@shared/Domain/ValueObject/ValueObject';
import {InvalidArgumentError} from '@shared/Domain/Error/InvalidArgumentError';

export abstract class StringValueObject extends ValueObject<string> {
    validate() {
        if (typeof this.value !== 'string') {
            throw InvalidArgumentError.withText(
                `${this.constructor.name}: invalid value type`,
            );
        }
        if (this.value.length <= 0) {
            throw InvalidArgumentError.withText(
                `${this.constructor.name}: The message is to short`,
            );
        }
    }

    toString(): string {
        return String(this.value);
    }
}
