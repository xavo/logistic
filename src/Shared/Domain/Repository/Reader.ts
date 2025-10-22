import {Criteria} from '../Criteria/Criteria';
import {Entity, EntityProps, UniqueEntityId} from '../Entity';

export interface Reader<T extends Entity<EntityProps>> {
    find(id: UniqueEntityId): Promise<T | null>;
    findByCriteria(criteria: Criteria): Promise<T | null>;
    search(criteria: Criteria): Promise<T[]>;
    count(criteria: Criteria): Promise<number>;
    getAll(): Promise<T[]>;
    findByGuid(id: UniqueEntityId): Promise<T | null>;
}
