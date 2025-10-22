import {Entity, EntityProps} from './Entity';

export interface Hydrate<T extends Entity<EntityProps>> {
    fromPrimitives(data: unknown): T;
    toPrimitives(entity: T): unknown;
}
