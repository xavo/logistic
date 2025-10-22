import {UuidValueObject} from '@shared/Domain/ValueObject/UuidValueObject';
import {Criteria} from '@shared/Domain/Criteria/Criteria';
import {Entity, EntityProps} from '@shared/Domain/Entity';
import {BaseRepository} from '@shared/Domain/Repository/BaseRepository';
import {DomainError} from '@shared/Domain/Error/DomainError';
import {Filter} from '@shared/Domain/Criteria/Filter';
import {Operator} from '@shared/Domain/Criteria/FilterOperator';
import {Filters} from '@shared/Domain/Criteria/Filters';

export class InMemoryBaseRepository<T extends Entity<EntityProps>>
    implements BaseRepository<T>
{
    protected data: Map<string, T>;

    constructor() {
        this.data = new Map<string, T>();
    }

    async count(criteria: Criteria): Promise<number> {
        const found: T[] = await this.filterCriteria(criteria.filters);
        return found.length;
    }
    async update(id: UuidValueObject, data: T): Promise<void> {
        await this.data.set(id.toString(), data);
    }

    async find(id: UuidValueObject): Promise<T | null> {
        const value = await this.data.get(id.value.toString());
        return value ?? null;
    }
    async findByGuid(id: UuidValueObject): Promise<T | null> {
        const value = await this.data.get(id.value.toString());
        return value ?? null;
    }
    async findByCriteria(criteria: Criteria): Promise<T | null> {
        const found = await this.search(criteria);
        if (found.length > 1) {
            throw DomainError.withText('To many results');
        }
        return found.at(-1) ?? null;
    }
    async search(criteria: Criteria): Promise<T[]> {
        let found = this.filterCriteria(criteria.filters);

        if (criteria.limit) {
            const start = criteria.offset ? criteria.offset - 1 : 0;
            found = found.slice(start, start + criteria.limit);
        }

        return found;
    }

    async create(data: T): Promise<void> {
        await this.data.set(data.entityId.toString(), data);
    }
    async createMany(data: T[]): Promise<void> {
        data.forEach(
            async (entity) =>
                await this.data.set(entity.entityId.toString(), entity),
        );
    }
    async delete(data: T): Promise<void> {
        await this.data.delete(data.entityId.toString());
    }
    async deleteByCriteria(criteria: Criteria): Promise<void> {
        const entites = this.filterCriteria(criteria.filters);
        entites.forEach(async (entity) => await this.delete(entity));
    }

    async getAll(): Promise<T[]> {
        const data = [...this.data.values()];
        return data;
    }

    hydrate(id: string) {
        return this.data.get(id) as T;
    }

    private filterValue(obj: T, filter: Filter) {
        const {field, value, operator} = filter;

        const primitives = obj.toPrimitives();
        switch (operator.toString()) {
            case Operator.EQUAL: {
                return primitives[String(field)] === value;
            }
            case Operator.NOT_EQUAL: {
                return primitives[String(field)] !== value;
            }
            case Operator.LIKE: {
                return String(value).includes(
                    String(primitives[String(field)]),
                );
            }
            // TODO IMPLEMENTAR GT LT CONTAINS.... CUANDO LAS NECESITEMOS >.<
            default: {
                return false;
            }
        }
    }

    private filterByOr(obj: T, filters: Filter[]): boolean {
        if (filters.length === 0) {
            return true;
        }
        for (const filter of filters) {
            if (this.filterValue(obj, filter)) {
                return true;
            }
        }
        return false;
    }

    private filterByAnd(obj: T, filters: Filter[]): boolean {
        if (filters.length === 0) {
            return true;
        }
        for (const filter of filters) {
            if (!this.filterValue(obj, filter)) {
                return false;
            }
        }
        return true;
    }

    protected filterCriteria(filters: Filters) {
        let found: T[] = [...this.data.values()];

        const orFilters = filters.filter(
            (filter) => !filter.logicOperator.isAnd(),
        );
        const andFilters = filters.filter((filter) =>
            filter.logicOperator.isAnd(),
        );

        found = found.filter((obj) => this.filterByOr(obj, orFilters));
        found = found.filter((obj) => this.filterByAnd(obj, andFilters));

        return found;
    }
}
