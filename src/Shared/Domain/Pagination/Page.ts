import {InvalidArgumentError} from '../Error/InvalidArgumentError';
import {NumberValueObject} from '../ValueObject/NumberValueObject';

export class Page extends NumberValueObject {
    constructor(value: number) {
        super(value);
        if (value < 1) {
            throw InvalidArgumentError.withText('Page must be greater than 0');
        }
    }
}
