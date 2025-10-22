import {LoggerService, LogLevel as NestLogLevel} from '@nestjs/common';
import {
    createLogger,
    format,
    Logger as BaseWinstonLogger,
    LoggerOptions as WinstonLoggerOptions,
    transports as WinstonTransports,
} from 'winston';
import * as Transport from 'winston-transport';
import {Logger} from '../Domain/Logger';
import {get} from 'env-var';

interface TransportsInterface {
    console: Transport;
}

type LogLevel = NestLogLevel | 'info';

export class WinstonLogger implements LoggerService, Logger {
    public readonly logger: BaseWinstonLogger;

    constructor(level: LogLevel = 'info') {
        const isLocal = get('NODE_ENV').required().asString() === 'local';
        const transports: TransportsInterface = {
            console: new WinstonTransports.Console({
                level: isLocal ? level : 'warn',
            }),
        };

        const options: WinstonLoggerOptions = {
            format: format.combine(
                format.errors({stack: true}),
                format.timestamp({format: 'isoDateTime'}),
                format.json(),
                isLocal
                    ? format.prettyPrint({colorize: true})
                    : format.printf(
                          ({level, message, timestamp, ...metadata}) => {
                              return `${timestamp} ${level}: ${message} ${JSON.stringify(metadata)}`;
                          },
                      ),
            ),
            transports: [transports.console],
            handleRejections: true,
            rejectionHandlers: [transports.console],
            exitOnError: true,
        };

        this.logger = createLogger(options);
    }

    log(message: string, ...otherParams: unknown[]): void {
        this.info(message, ...otherParams);
    }

    info(message: string, ...otherParams: unknown[]): void {
        this.logger.info(message, ...otherParams);
    }

    error(message: string | Error, ...otherParams: unknown[]): void {
        // Nestjs uses second argument of directly as "stack"
        if (typeof otherParams[0] === 'string') {
            // eslint-disable-next-line no-param-reassign
            otherParams[0] = {
                error: {kind: 'Error', message, stack: otherParams[0]},
            };
        }

        this.logger.error(message as string, ...otherParams);
    }

    warn(message: string, ...otherParams: unknown[]): void {
        this.logger.warn(message, ...otherParams);
    }

    debug(message: string, ...otherParams: unknown[]): void {
        this.logger.debug(message, ...otherParams);
    }

    verbose(message: string, ...otherParams: unknown[]): void {
        this.logger.verbose(message, ...otherParams);
    }
}
