import {ValueObject} from '@shared/Domain/ValueObject/ValueObject';
import {InvalidArgumentError} from '@shared/Domain/Error/InvalidArgumentError';

export class DecimalValueObject extends ValueObject<number> {
    public static create(): DecimalValueObject {
        // Genera un número decimal aleatorio entre 0 y 100 con 4 decimales
        const randomDecimal = Number((Math.random() * 100).toFixed(4));
        return new this(randomDecimal);
    }
    validate() {
        if (typeof this.value !== 'number') {
            throw InvalidArgumentError.withText(
                `DecimalValueObject: value must be a number`,
            );
        }

        if (!Number.isFinite(this.value)) {
            throw InvalidArgumentError.withText(
                `DecimalValueObject: value must be a finite number`,
            );
        }
    }

    toString(): string {
        return this.value.toFixed(4);
    }

    greaterOrEqualThan(other: DecimalValueObject): boolean {
        return this.value >= other.value;
    }

    add(other: DecimalValueObject): number {
        return Number((this.value + other.value).toFixed(4));
    }

    subtract(other: DecimalValueObject): number {
        return Number((this.value - other.value).toFixed(4));
    }

    multiply(other: DecimalValueObject): number {
        return Number((this.value * other.value).toFixed(4));
    }

    divide(other: DecimalValueObject): number {
        if (other.value === 0) {
            throw InvalidArgumentError.withText(
                `DecimalValueObject: cannot divide by zero`,
            );
        }
        return Number((this.value / other.value).toFixed(4));
    }
}
