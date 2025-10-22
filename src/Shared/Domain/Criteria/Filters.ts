import {Primitive} from '../Primitive';
import {Filter} from './Filter';
import {FilterOperator} from './FilterOperator';

export type FiltersProps = {
    field: string;
    operator: string;
    value: Primitive;
    logicOperator?: string;
};
export class Filters {
    constructor(private readonly collection: Array<Filter> = []) {}

    public get length(): number {
        return this.collection.length;
    }

    static fromPrimitives(filters: FiltersProps[]): Filters {
        return new Filters(
            filters.map((values) => Filter.fromPrimitives(values)),
        );
    }

    static none(): Filters {
        return new Filters();
    }
    static equal(field: string, value: Primitive): Filters {
        return new Filters([
            Filter.fromPrimitives({
                field,
                operator: FilterOperator.Equal,
                value,
            }),
        ]);
    }
    static between(field: string, min: Primitive, max: Primitive): Filters {
        return new Filters([
            Filter.fromPrimitives({
                field,
                operator: FilterOperator.Between,
                value: [min, max],
            }),
        ]);
    }
    static in(field: string, value: Primitive[]): Filters {
        return new Filters([
            Filter.fromPrimitives({
                field,
                operator: FilterOperator.In,
                value,
            }),
        ]);
    }
    public map<T>(callbackFn: (filter: Filter) => T): T[] {
        return this.collection.map<T>((filter) => callbackFn(filter));
    }

    public forEach(callbackFn: (filter: Filter) => void): void {
        this.collection.forEach((filter) => callbackFn(filter));
    }

    public filter(callbackFn: (filter: Filter) => boolean): Filter[] {
        return this.collection.filter((filter) => callbackFn(filter));
    }
    public find(callbackFn: (filter: Filter) => boolean): Filter | undefined {
        return this.collection.find((filter) => callbackFn(filter));
    }
}
