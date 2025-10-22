import {DomainError, ErrorCodes} from './DomainError';

export class InvalidArgumentError extends DomainError {
    constructor(message?: string) {
        super(
            message ?? 'Unprocessable entity',
            ErrorCodes.UNPROCESSABLE_ENTITY,
        );
    }
    static withText(message: string): InvalidArgumentError {
        return super.withText(message);
    }
}
