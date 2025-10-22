import {Criteria} from '../Criteria/Criteria';
import {Entity, EntityProps, UniqueEntityId} from '../Entity';

export interface Writer<T extends Entity<EntityProps>> {
    create(entity: T): Promise<void>;
    update(id: UniqueEntityId, entity: T): Promise<void>;
    delete(entity: T): Promise<void>;
    deleteByCriteria(criteria: Criteria): Promise<void>;
    createMany(entities: T[]): Promise<void>;
}
