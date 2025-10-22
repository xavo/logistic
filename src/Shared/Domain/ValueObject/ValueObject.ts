import isEqual from 'lodash/isEqual';
import {Primitive} from '@shared/Domain/Primitive';

export abstract class ValueObject<T extends Primitive> {
    constructor(readonly value: T) {
        this.validate();
    }

    equals(other: ValueObject<T> | number | string): boolean {
        if (other instanceof ValueObject) {
            return isEqual(this.value, other.value);
        }
        return this.value === other;
    }

    abstract validate(): void;

    abstract toString(): string;
}
