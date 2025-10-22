import {InvalidArgumentError} from '@shared/Domain/Error/InvalidArgumentError';
import {Primitive} from '@shared/Domain/Primitive';
import {ValueObject} from './ValueObject';

export class EnumValueObject<
    T extends Omit<Primitive, 'null' | 'undefined'>,
> extends ValueObject<T> {
    constructor(
        value: T,
        readonly validValues: T[],
    ) {
        super(value);
        this.ensureValidValue();
    }

    private ensureValidValue(): void {
        if (!this.validValues.includes(this.value)) {
            throw InvalidArgumentError.withText(
                `${this.constructor.name}: invalid enum value with value ${this.value}`,
            );
        }
    }

    // We cannot use validate in this case because we don't have validValues on this until Object is constructed
    // So we implement empty function
    validate(): void {}

    toString(): string {
        return String(this.value);
    }
}
