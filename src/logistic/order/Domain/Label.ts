import {Entity, EntityProps} from '@shared/Domain/Entity';
import {TrackingNumber} from './ValueObject/TrackingNumber';
import {LabelUrl} from './ValueObject/LabelUrl';
import {CreatedAt} from './ValueObject/CreatedAt';

export interface LabelProps extends EntityProps {
    id: string;
    labelUrl: string;
    createdAt: string;
}
export class Label extends Entity<LabelProps> {
    constructor(
        readonly id: TrackingNumber,
        readonly labelUrl: LabelUrl,
        readonly createdAt: CreatedAt,
    ) {
        super(id);
    }
    toPrimitives(): LabelProps {
        return {
            id: this.id.value,
            labelUrl: this.labelUrl.value,
            createdAt: this.createdAt.value,
        };
    }
    static fromPrimitives(data: LabelProps): Label {
        return new Label(
            new TrackingNumber(data.id),
            new LabelUrl(data.labelUrl),
            new CreatedAt(data.createdAt),
        );
    }
}
