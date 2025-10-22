import {EntityProps} from '@shared/Domain/Entity';
import {Id} from './Id';
import {AggregateRoot} from '@shared/Domain/AggregateRoot';

export interface HealthProps extends EntityProps {}

export class Health extends AggregateRoot<HealthProps> {
    private constructor(id: Id) {
        super(id);
    }

    static create(id?: Id): Health {
        return new Health(id ?? Id.create());
    }

    toPrimitives(): HealthProps {
        return Object.freeze({id: this.aggregateId.toString()});
    }

    static fromPrimitives(data: HealthProps): Health {
        return new Health(new Id(data.id as string));
    }
}
