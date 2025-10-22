import {DomainError, ErrorCodes} from './DomainError';

export class ServerError extends DomainError {
    constructor() {
        super('Server Error', ErrorCodes.SERVER_ERROR);
    }
    static withText(message: string): ServerError {
        return super.withText(message);
    }
}
