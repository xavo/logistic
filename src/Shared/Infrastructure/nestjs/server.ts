/* eslint-disable @typescript-eslint/no-explicit-any */
import {LoggerService, Type} from '@nestjs/common';
import {NestFactory} from '@nestjs/core';
import {from} from 'env-var';
import {Server as SharedServer} from '../../Domain/Server';
import {Logger} from '../../Domain/Logger';
import {HttpExceptionFilter} from './httpException.filter';
import session from 'express-session';
import * as dotenv from 'dotenv';
import {NestExpressApplication} from '@nestjs/platform-express';
import express from 'express';
dotenv.config();
export class Server implements SharedServer {
    private app?: NestExpressApplication;

    private API_VERSION: string;
    private API_PREFIX: string;

    private NODE_ENV: string;

    private CORS_ORIGINS: string[];

    constructor(
        readonly port: number,
        readonly logger: Logger,
        readonly AppModule: Type<any>,
    ) {
        this.port = port;
        const env = from(process.env, {}, this.customLogger);
        this.API_VERSION = env.get('API_VERSION').required().asString();
        this.API_PREFIX = env.get('API_PREFIX').required().asString();
        this.NODE_ENV = env.get('NODE_ENV').required().asString();
        this.CORS_ORIGINS = env
            .get('CORS_ORIGINS')
            .required()
            .asString()
            .split(',');
    }

    async stop(): Promise<void> {
        await this.app?.close();
    }

    async start(): Promise<void> {
        this.app = await NestFactory.create<NestExpressApplication>(
            this.AppModule,
            {
                logger: this.logger as unknown as LoggerService,
            },
        );

        const server = this.app.getHttpAdapter().getHttpServer();

        const keepAliveTimeout = Number.parseInt(
            process.env.HTTP_KEEP_ALIVE_TIMEOUT ?? '65000',
            10,
        );
        server.keepAliveTimeout = keepAliveTimeout;
        server.headersTimeout = Number.parseInt(
            process.env.HTTP_HEADERS_TIMEOUT ?? String(keepAliveTimeout + 1000),
            10,
        );

        this.app.set('query parser', 'extended');
        this.app.use(express.json({limit: '50mb'}));
        this.app.use(express.urlencoded({limit: '50mb', extended: true}));

        this.app.useGlobalFilters(new HttpExceptionFilter());
        this.app.enableCors({origin: this.CORS_ORIGINS});

        if (this.API_VERSION) {
            this.app.setGlobalPrefix(`${this.API_PREFIX}/${this.API_VERSION}`);
        }
        if (this.NODE_ENV !== 'test') {
            this.app.enableShutdownHooks();
        }

        this.app.use(
            session({
                secret: 'keyboard',
                resave: false,
                saveUninitialized: false,
                //Settings object for the session ID cookie. The default value is { path: '/', httpOnly: true, secure: false, maxAge: null }.
                cookie: {
                    secure: process.env.NODE_ENV === 'dev' ? false : true,
                    maxAge: 1 * 60 * 60 * 1000,
                },
            }),
        );

        await this.app.listen(this.port, () => {
            this.logger.info(
                `  Backend App is running at http://localhost:${this.port} in ${this.NODE_ENV} mode`,
            );
            this.logger.info('  Press CTRL-C to stop\n');
        });
    }

    private customLogger = (varname: string, str: string) => {
        this.logger.info(`ENV-VAR (${varname}): ${str}`);
    };
}
