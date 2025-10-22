import {IPrimitive} from './Primitive';
import {UuidValueObject} from './ValueObject/UuidValueObject';

export type UniqueEntityId = UuidValueObject;

export interface EntityProps extends IPrimitive {
    id: string;
}
export abstract class Entity<T extends EntityProps = EntityProps> {
    abstract toPrimitives(): T;

    constructor(protected readonly id: UniqueEntityId) {}

    get entityId(): UniqueEntityId {
        return this.id;
    }

    static isEntity(entity: unknown): entity is Entity<EntityProps> {
        return entity instanceof Entity;
    }

    public equals(object?: Entity<T>): boolean {
        if (object == null) {
            return false;
        }

        if (this === object) {
            return true;
        }

        if (!Entity.isEntity(object)) {
            return false;
        }

        return this.id === object.id;
    }
}
