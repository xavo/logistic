import {ArgumentsHost, Catch, ExceptionFilter, Logger} from '@nestjs/common';
import {DomainError} from '@shared/Domain/Error/DomainError';
import {Response} from 'express';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
    private readonly logger = new Logger(HttpExceptionFilter.name);

    catch(exception: Error, host: ArgumentsHost) {
        const isProduction = process.env.NODE_ENV === 'production';
        if (!isProduction) {
            this.logger.error(exception);
        }
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();
        if (exception instanceof DomainError) {
            const {message, errorCode} = exception;

            return response.status(errorCode).json({
                statusCode: errorCode,
                message,
            });
        }
        this.logger.error(exception);

        return response.status(500).json({
            statusCode: 500,
            message: exception.message,
        });
    }
}
