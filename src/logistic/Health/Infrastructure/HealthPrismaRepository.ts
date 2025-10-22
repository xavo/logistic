import {Health} from '../Domain/Health';
import {HealthRepository} from '../Domain/HealthRepository';
import {PrismaBaseRepository} from '@shared/Infrastructure/Persistence/prisma/PrismaBaseRepository';

export class HealthPrismaRepository
    extends PrismaBaseRepository<Health>
    implements HealthRepository {}
