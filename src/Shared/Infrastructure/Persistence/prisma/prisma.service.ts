/* eslint-disable @typescript-eslint/no-explicit-any */
import {OnModuleDestroy, OnModuleInit} from '@nestjs/common';
import {PrismaClient} from '@prisma/client';

export class PrismaService
    extends PrismaClient
    implements OnModuleInit, OnModuleDestroy
{
    constructor() {
        super({
            log: ['info', 'warn', 'error'],
        });
    }

    async onModuleInit() {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-call
        await this.$connect();
    }

    async onModuleDestroy() {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-call
        await this.$disconnect();
    }
}
