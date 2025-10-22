import {InvalidArgumentError} from '@shared/Domain/Error/InvalidArgumentError';
import {ValueObject} from './ValueObject';

export abstract class DatetimeValueObject extends ValueObject<string> {
    constructor(value: string | Date) {
        value =
            value instanceof Date
                ? value.toISOString()
                : DatetimeValueObject.ensureIsDate(value);

        super(value);
    }
    validate() {}
    toString(): string {
        return String(this.value);
    }

    protected static ensureIsDate(value: string): string {
        const date = new Date(value);

        if (Number.isNaN(date.getTime())) {
            throw InvalidArgumentError.withText(
                `${this.constructor.name}: "${value}" is not a valid Date`,
            );
        }

        return date.toISOString();
    }

    isBefore(other: DatetimeValueObject): boolean {
        return this.value < other.value;
    }

    isAfter(other: DatetimeValueObject): boolean {
        return this.value > other.value;
    }
    static now<T extends DatetimeValueObject>(this: new (value: Date) => T): T {
        return new this(new Date());
    }
}
