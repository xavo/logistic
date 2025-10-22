import {DomainError, ErrorCodes} from './DomainError';

export class ForbiddenError extends DomainError {
    constructor(message?: string) {
        super(message || 'Forbidden', ErrorCodes.FORBIDDEN);
    }

    static withText(message: string): ForbiddenError {
        return super.withText(message);
    }
}
