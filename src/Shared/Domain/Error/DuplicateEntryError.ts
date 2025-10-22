import {DomainError, ErrorCodes} from './DomainError';

export class DuplicateEntryError extends DomainError {
    constructor(message?: string) {
        super(message ?? 'Duplicate entry', ErrorCodes.DUPLICATE_ENTRY);
    }
    static withText(message: string): DuplicateEntryError {
        return super.withText(message);
    }
}
