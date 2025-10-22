import {InvalidArgumentError} from '../Error/InvalidArgumentError';
import {EnumValueObject} from '../ValueObject/EnumValueObject';

enum LogicSymbol {
    AND = 'AND',
    OR = 'OR',
}

export class LogicOperator extends EnumValueObject<LogicSymbol> {
    public static readonly And = LogicSymbol.AND;

    public static readonly Or = LogicSymbol.OR;

    constructor(value: LogicSymbol) {
        super(value, Object.values(LogicSymbol));
    }

    static fromValue(value: string): LogicOperator {
        switch (value) {
            case String(this.And): {
                return new LogicOperator(LogicSymbol.AND);
            }
            case String(this.Or): {
                return new LogicOperator(LogicSymbol.OR);
            }
            default: {
                throw InvalidArgumentError.withText(
                    `The logic operator ${value} is invalid`,
                );
            }
        }
    }

    isAnd(): boolean {
        return this.value === LogicSymbol.AND;
    }

    toString(): string {
        return String(this.value);
    }

    validate(): void {}
}
