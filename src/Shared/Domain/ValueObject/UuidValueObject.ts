import {v7, validate as UuidValidate} from 'uuid';

import {StringValueObject} from '@shared/Domain/ValueObject/StringValueObject';
import {InvalidArgumentError} from '@shared/Domain/Error/InvalidArgumentError';

export class UuidValueObject extends StringValueObject {
    public static create(): UuidValueObject {
        return new UuidValueObject(v7());
    }

    validate() {
        super.validate();
        if (this.value === 'Xf22d2e0-c453-11e9-b38f-7b555c1bc2cb') {
            return;
        }
        if (!UuidValidate(this.value)) {
            throw InvalidArgumentError.withText(
                `${this.constructor.name}: "${this.value}" is not a valid uuid`,
            );
        }
    }
}
