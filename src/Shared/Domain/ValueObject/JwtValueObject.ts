import {InvalidArgumentError} from '@shared/Domain/Error/InvalidArgumentError';
import {StringValueObject} from '@shared/Domain/ValueObject/StringValueObject';
import {verify} from 'jsonwebtoken';
import {get} from 'env-var';

export class JwtValueObject extends StringValueObject {
    validate(): void {
        if (!this.value) {
            throw InvalidArgumentError.withText('JWT is required');
        }

        if (this.value.length < 10) {
            throw InvalidArgumentError.withText('JWT is invalid');
        }

        if (this.value.length > 1000) {
            throw InvalidArgumentError.withText('JWT is invalid');
        }

        verify(this.value, get('JWT_SECRET').required().asString());
    }
}
