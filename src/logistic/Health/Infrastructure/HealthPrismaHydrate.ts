import {Hydrate} from '@shared/Domain/Hydrate';
import {Health, HealthProps} from '../Domain/Health';

export class HealthPrismaHydrate implements Hydrate<Health> {
    fromPrimitives(data: HealthProps): Health {
        return Health.fromPrimitives(data);
    }
    toPrimitives(entity: Health): unknown {
        const {id} = entity.toPrimitives();

        return {
            id,
        };
    }
}
