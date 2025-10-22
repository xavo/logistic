import {Entity, EntityProps} from '@shared/Domain/Entity';
import {Primitive} from '@shared/Domain/Primitive';
import {Hydrate} from '@shared/Domain/Hydrate';
import {Criteria} from '@shared/Domain/Criteria/Criteria';
import {Filter} from '@shared/Domain/Criteria/Filter';
import {FilterOperator} from '@shared/Domain/Criteria/FilterOperator';
import {BaseRepository} from '@shared/Domain/Repository/BaseRepository';
import {DelegateType} from './delegate.type';
import {DomainError} from '@shared/Domain/Error/DomainError';
import {UuidValueObject} from '@shared/Domain/ValueObject/UuidValueObject';
import {StringValueObject} from '@shared/Domain/ValueObject/StringValueObject';

type OperatorType =
    | 'endsWith'
    | 'startsWith'
    | 'contains'
    | 'equals'
    | 'not'
    | 'in'
    | 'notIn'
    | 'gt'
    | 'lt'
    | 'gte'
    | 'lte';

type WhereType<T> = {
    [K in keyof T]?: {
        [operator in OperatorType]?: Primitive | Primitive[];
    };
};

type OrWhereType<T> = {
    OR?: WhereType<T>[];
};

type QueryBuilderType<T> = WhereType<T> & OrWhereType<T>;
export abstract class PrismaBaseRepository<
    T extends Entity<EntityProps> = Entity<EntityProps>,
> implements BaseRepository<T>
{
    protected relations: string[] = [];
    constructor(
        protected readonly model: DelegateType,
        protected readonly hydrate: Hydrate<T>,
    ) {}
    async count(criteria: Criteria): Promise<number> {
        const {where} = this.criteriaToQueryBuilder(criteria);
        const total = await this.model.count({where});
        return Number(total);
    }

    async findByCriteria(criteria: Criteria): Promise<T | null> {
        const result = await this.search(criteria);
        if (result.length > 1) {
            throw DomainError.withText('To many results');
        }
        const entity = result.at(-1);
        return entity || null;
    }

    async find(id: UuidValueObject): Promise<T | null> {
        const include = this.includeRelations();

        const data = await this.model.findUnique({
            where: {id: id.value},
            include,
        });
        if (!data) {
            return null;
        }
        return this.hydrate.fromPrimitives(data);
    }
    async findByGuid(id: StringValueObject): Promise<T | null> {
        const include = this.includeRelations();
        const data = await this.model.findUnique({
            where: {guid: id.value},
            include,
        });
        if (!data) {
            return null;
        }
        return this.hydrate.fromPrimitives(data);
    }
    async search(criteria: Criteria): Promise<T[]> {
        const include = this.includeRelations();
        const {where, orderBy, skip, take} =
            this.criteriaToQueryBuilder(criteria);
        const data = (await this.model.findMany({
            skip,
            take,
            include,
            where,
            orderBy,
        })) as [];
        return data.map((d: unknown) => this.hydrate.fromPrimitives(d));
    }
    async groupBy(
        columnToCount: string,
        columns: string[],
        criteria: Criteria,
    ): Promise<T[]> {
        const {where, orderBy} = this.criteriaToQueryBuilder(criteria);
        const data = (await this.model.groupBy({
            by: columns,
            _count: {
                columnToCount, // Realiza el conteo sobre las columnas específicas
            },
            where: {
                where,
            },
            orderBy: {
                orderBy,
            },
        })) as [];
        return data.map((d: unknown) => this.hydrate.fromPrimitives(d));
    }
    async create(data: T): Promise<void> {
        const toPersist = this.hydrate.toPrimitives(data);
        await this.model.create({data: toPersist});
    }
    async createMany(data: T[]): Promise<void> {
        const toPersist = data.map((d) => this.hydrate.toPrimitives(d));
        await this.model.createMany({data: toPersist});
    }
    async delete(entity: T): Promise<void> {
        await this.model.delete({where: {id: entity.entityId.value}});
    }

    async deleteByCriteria(criteria: Criteria): Promise<void> {
        const {where} = this.criteriaToDeleteQueryBuilder(criteria);
        await this.model.deleteMany({where});
    }

    async deleteByGuid(guid: UuidValueObject): Promise<void> {
        await this.model.delete({where: {guid: guid.value}});
    }

    async update(id: UuidValueObject, data: T): Promise<void> {
        const toPersist = this.hydrate.toPrimitives(data) as Record<
            string,
            unknown
        >;
        // si existe el campo id en el payload, se debe eliminar, a menos que sea distinto al id de la entidad
        // en entidades recursivas, al intentar actualizar el id, por más que sea el mismo valor, produce un error
        const dataWithoutId = Object.fromEntries(
            Object.entries(toPersist).filter(
                ([key]) =>
                    key !== 'id' ||
                    (key === 'id' && toPersist.id !== id.toString()),
            ),
        );
        await this.model.update({
            where: {
                id: id.toString(),
            },
            data: dataWithoutId,
        });
    }

    async updateByCriteria(
        criteria: Criteria,
        data: Partial<T>,
    ): Promise<void> {
        const {where} = this.criteriaToQueryBuilder(criteria);
        const toPersist = this.hydrate.toPrimitives(data as T);
        await this.model.updateMany({
            where,
            data: toPersist,
        });
    }

    async updateByGuid(guid: UuidValueObject, data: Partial<T>): Promise<void> {
        const toPersist = this.hydrate.toPrimitives(data as T);
        await this.model.update({
            where: {guid: guid.value},
            data: toPersist,
        });
    }

    async getAll(): Promise<T[]> {
        const include = this.includeRelations();
        const data = (await this.model.findMany({include})) as T[];
        return data.map((d: unknown) => this.hydrate.fromPrimitives(d));
    }

    public criteriaToDeleteQueryBuilder(criteria: Criteria): {
        where: Record<string, unknown>;
    } {
        let where: Record<string, unknown> = {};
        criteria.filters.forEach((filter: Filter) => {
            const {field, value} = filter;
            const operatorValue = this.operatorToDatabase(filter.operator);

            const fieldName: string = String(field);
            const operator =
                filter.operator.value === FilterOperator.In
                    ? {[fieldName]: {[operatorValue]: value}}
                    : {[fieldName]: value};

            where = {
                ...where,
                ...operator,
            };
        });

        return {where};
    }

    public criteriaToQueryBuilder(criteria: Criteria): {
        where: QueryBuilderType<T>;
        orderBy: Record<string, unknown>;
        skip?: number;
        take?: number;
    } {
        let where: QueryBuilderType<T> = {};
        let orderBy: Record<string, unknown> = {};
        let skip = undefined;
        let take = undefined;
        criteria.filters.forEach((filter: Filter) => {
            const {field, operator, value} = filter;
            const fieldName: string = String(field);
            const operatorValue = this.operatorToDatabase(operator);
            const isBetween = operator.value === FilterOperator.Between;
            const condition = isBetween
                ? {
                      [fieldName]: {
                          gte: Array.isArray(value) ? value[0] : value,
                          lte: Array.isArray(value) ? value[1] : value,
                      },
                  }
                : Array.isArray(value)
                  ? {
                        [fieldName]: {
                            [operatorValue]: value.filter(
                                (v) => v !== undefined && v !== null,
                            ),
                        },
                    }
                  : {[fieldName]: {[operatorValue]: value}};
            where = filter.logicOperator.isAnd()
                ? {
                      ...where,
                      ...condition,
                  }
                : ({
                      ...where,
                      OR: [...(where.OR || []), condition],
                  } as QueryBuilderType<T>);
        });

        if (criteria.order) {
            orderBy = {
                [String(criteria.order.orderBy)]: String(
                    criteria.order.orderType,
                ),
            };
        }

        if (criteria.offset) {
            skip = criteria.offset;
        }
        if (criteria.limit) {
            take = criteria.limit;
        }

        return {where, orderBy, skip, take};
    }

    public operatorToDatabase(operator: FilterOperator): string {
        const prismaMap = {
            [String(FilterOperator.Equal)]: 'equals',
            [String(FilterOperator.NotEqual)]: 'not',
            [String(FilterOperator.Contains)]: 'in',
            [String(FilterOperator.In)]: 'in',
            [String(FilterOperator.Between)]: 'between',
            [String(FilterOperator.NotContains)]: 'notIn',
            [String(FilterOperator.GT)]: 'gt',
            [String(FilterOperator.LT)]: 'lt',
            [String(FilterOperator.Like)]: 'contains',
            [String(FilterOperator.Is)]: 'equals',
            [String(FilterOperator.IsNot)]: 'not',
            [String(FilterOperator.GTE)]: 'gte',
            [String(FilterOperator.LTE)]: 'lte',
        };

        return prismaMap?.[operator.value] ?? operator.value.toString();
    }
    protected includeRelations(): Record<string, boolean> {
        const include: Record<string, boolean> = {};
        if (this.relations) {
            this.relations.forEach((relation) => {
                include[relation] = true;
            });
        }
        return include;
    }
}
