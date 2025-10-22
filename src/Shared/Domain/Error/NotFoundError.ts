import {DomainError, ErrorCodes} from './DomainError';

export class NotFoundError extends DomainError {
    constructor(message?: string) {
        super(message ?? 'Not found', ErrorCodes.NOT_FOUND);
    }
    static withText(message: string): NotFoundError {
        return super.withText(message);
    }
}
