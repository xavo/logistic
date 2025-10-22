import {ValueObject} from '@shared/Domain/ValueObject/ValueObject';
import {InvalidArgumentError} from '@shared/Domain/Error/InvalidArgumentError';

export abstract class NumberValueObject extends ValueObject<number> {
    validate() {
        if (typeof this.value !== 'number') {
            throw InvalidArgumentError.withText(
                `${this.constructor.name}: invalid value type`,
            );
        }
    }

    toString(): string {
        return String(this.value);
    }

    greaterOrEqualThan(other: NumberValueObject | number): boolean {
        if (other instanceof NumberValueObject) {
            return this.value >= other.value;
        }
        return this.value >= other;
    }

    greaterThan(other: NumberValueObject | number): boolean {
        if (other instanceof NumberValueObject) {
            return this.value > other.value;
        }
        return this.value > other;
    }
}
