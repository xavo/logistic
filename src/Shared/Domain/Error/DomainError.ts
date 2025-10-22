export enum ErrorCodes {
    BAD_REQUEST = 400,
    UNAUTHORIZED = 401,
    FORBIDDEN = 403,
    SERVER_ERROR = 500,
    NOT_FOUND = 404,
    DUPLICATE_ENTRY = 409,
    PRECONDITION_FAILED = 412,
    UNPROCESSABLE_ENTITY = 422,
}
export type ErrorCode = 422 | 400 | 401 | 403 | 500 | 404 | 409 | 412;
export abstract class DomainError extends Error {
    public errorCode: number;

    protected constructor(
        message: string,
        readonly code?: ErrorCode,
    ) {
        super(message);
        this.errorCode = code ?? ErrorCodes.SERVER_ERROR;
    }

    static withText(message: string, code?: ErrorCode) {
        return Reflect.construct(this, [message, code]);
    }
}
