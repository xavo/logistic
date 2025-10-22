import {StringValueObject} from '@shared/Domain/ValueObject/StringValueObject';
import {InvalidArgumentError} from '@shared/Domain/Error/InvalidArgumentError';

export class UrlValueObject extends StringValueObject {
    constructor(value: string) {
        super(value);
        this.validate();
    }

    validate() {
        super.validate();
        this.ensureIsValidURL(this.value);
    }

    private ensureIsValidURL(url: string): void {
        try {
            new URL(url);
        } catch {
            throw InvalidArgumentError.withText(
                `${this.constructor.name}: The URL is not valid`,
            );
        }
    }
}
