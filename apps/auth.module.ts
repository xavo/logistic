import {Module} from '@nestjs/common';
import {JwtModule} from '@nestjs/jwt';
import {authenticationService} from '@shared/Infrastructure/authenticationService';
import {APP_GUARD} from '@nestjs/core';
import {CommonModule} from 'apps/common.module';
import {AuthGuard} from './guards/auth.guard';
import {PrismaService} from '@shared/Infrastructure/Persistence/prisma/prisma.service';

@Module({
    imports: [
        CommonModule,
        JwtModule.register({
            secret: process.env.JWT_SECRET,
            signOptions: {expiresIn: process.env.JWT_EXPIRES_IN},
        }),
    ],
    providers: [
        {provide: APP_GUARD, useClass: AuthGuard},
        authenticationService,
        PrismaService,
    ],
    exports: [JwtModule],
})
export class AuthModule {}
