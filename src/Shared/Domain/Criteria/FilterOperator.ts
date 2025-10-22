import {InvalidArgumentError} from '../Error/InvalidArgumentError';
import {EnumValueObject} from '../ValueObject/EnumValueObject';

export enum Operator {
    EQUAL = '=',
    NOT_EQUAL = '!=',
    GT = '>',
    LT = '<',
    CONTAINS = 'CONTAINS',
    NOT_CONTAINS = 'NOT_CONTAINS',
    LIKE = 'LIKE',
    IS = 'IS',
    IS_NOT = 'IS_NOT',
    IN = 'IN',
    BETWEEN = 'BETWEEN',
    GTE = 'GTE',
    LTE = 'LTE',
}

export class FilterOperator extends EnumValueObject<Operator> {
    public static readonly Equal = Operator.EQUAL;

    public static readonly NotEqual = Operator.NOT_EQUAL;

    public static readonly GT = Operator.GT;
    public static readonly GTE = Operator.GTE;

    public static readonly LT = Operator.LT;

    public static readonly LTE = Operator.LTE;

    public static readonly Contains = Operator.CONTAINS;

    public static readonly NotContains = Operator.NOT_CONTAINS;

    public static readonly Like = Operator.LIKE;
    public static readonly In = Operator.IN;
    public static readonly Between = Operator.BETWEEN;
    public static readonly Is = Operator.IS;
    public static readonly IsNot = Operator.IS_NOT;

    constructor(value: Operator) {
        super(value, Object.values(Operator));
    }

    static fromValue(value: string): FilterOperator {
        switch (value) {
            case String(Operator.EQUAL): {
                return new FilterOperator(Operator.EQUAL);
            }
            case String(Operator.NOT_EQUAL): {
                return new FilterOperator(Operator.NOT_EQUAL);
            }
            case String(Operator.GT): {
                return new FilterOperator(Operator.GT);
            }
            case String(Operator.LT): {
                return new FilterOperator(Operator.LT);
            }
            case String(Operator.CONTAINS): {
                return new FilterOperator(Operator.CONTAINS);
            }
            case String(Operator.NOT_CONTAINS): {
                return new FilterOperator(Operator.NOT_CONTAINS);
            }
            case String(Operator.LIKE): {
                return new FilterOperator(Operator.LIKE);
            }
            case String(Operator.IN): {
                return new FilterOperator(Operator.IN);
            }
            case String(Operator.BETWEEN): {
                return new FilterOperator(Operator.BETWEEN);
            }
            case String(Operator.IS): {
                return new FilterOperator(Operator.IS);
            }
            case String(Operator.IS_NOT): {
                return new FilterOperator(Operator.IS_NOT);
            }
            case String(Operator.GTE): {
                return new FilterOperator(Operator.GTE);
            }
            case String(Operator.LTE): {
                return new FilterOperator(Operator.LTE);
            }
            default: {
                throw InvalidArgumentError.withText(
                    `The filter operator ${value} is invalid`,
                );
            }
        }
    }

    public isPositive(): boolean {
        return (
            this.value !== Operator.NOT_EQUAL &&
            this.value !== Operator.NOT_CONTAINS
        );
    }

    public isContainsOrNotContains(): boolean {
        return this.isContains() || this.isNotContains();
    }

    public isContains(): boolean {
        return this.value === FilterOperator.Contains;
    }

    public isNotContains(): boolean {
        return this.value === FilterOperator.NotContains;
    }

    protected throwErrorForInvalidValue(value: Operator): void {
        throw InvalidArgumentError.withText(
            `The filter operator ${value} is invalid`,
        );
    }

    static equal(): FilterOperator {
        return this.fromValue(Operator.EQUAL);
    }

    toString(): string {
        return String(this.value);
    }

    validate(): void {}
}
