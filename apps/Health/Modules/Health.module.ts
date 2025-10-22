import {Module} from '@nestjs/common';
import {Hydrate} from '@shared/Domain/Hydrate';
import {CommonModule} from 'apps/common.module';
import {HealthController} from '../Controllers/HealthController';
import {PrismaService} from '@shared/Infrastructure/Persistence/prisma/prisma.service';
import {HealthChecker} from 'src/logistic/Health/Application/HealthChecker';
import {HealthRepository} from 'src/logistic/Health/Domain/HealthRepository';
import {HealthPrismaRepository} from 'src/logistic/Health/Infrastructure/HealthPrismaRepository';
import {Health} from 'src/logistic/Health/Domain/Health';
import {HealthPrismaHydrate} from 'src/logistic/Health/Infrastructure/HealthPrismaHydrate';
import {HealthAdapter} from 'src/logistic/Health/Application/HealthAdapter';

@Module({
    imports: [CommonModule],
    providers: [
        {
            provide: HealthChecker,
            useFactory: (repository: HealthRepository): HealthChecker =>
                new HealthChecker(repository),
            inject: ['HealthRepository'],
        },
        {
            provide: 'HealthRepository',
            useExisting: HealthPrismaRepository,
        },
        {
            provide: HealthPrismaRepository,
            useFactory: (
                prismaService: PrismaService,
                hydrate: Hydrate<Health>,
            ): HealthPrismaRepository =>
                new HealthPrismaRepository(prismaService.health, hydrate),

            inject: [PrismaService, 'Hydrate'],
        },
        {
            provide: 'Hydrate',
            useFactory: () => new HealthPrismaHydrate(),
        },
        {
            provide: HealthAdapter,
            useFactory: (checker: HealthChecker): HealthAdapter =>
                new HealthAdapter(checker),
            inject: [HealthChecker],
        },
    ],
    controllers: [HealthController],
    exports: [HealthAdapter],
})
export class HealthModule {}
