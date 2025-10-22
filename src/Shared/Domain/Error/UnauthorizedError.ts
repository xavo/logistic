import {DomainError, ErrorCodes} from './DomainError';

export class UnauthorizedError extends DomainError {
    constructor() {
        super('Unauthorized', ErrorCodes.UNAUTHORIZED);
    }
    static withText(message: string): UnauthorizedError {
        return super.withText(message);
    }
}
