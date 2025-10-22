import {DatetimeValueObject} from '@shared/Domain/ValueObject/DatetimeValueObject';
import {MotherCreator} from '@test/src/Shared/Mother/MotherCreator';

class TestDatetimeValueObject extends DatetimeValueObject {}

describe('DatetimeValueObject', () => {
    it('debería crear un value object válido', () => {
        const date = MotherCreator.dateRandom();
        const vo = new TestDatetimeValueObject(date);
        expect(vo.value).toBe(date.toISOString());
    });

    it('debería lanzar error si el valor no es una fecha', () => {
        expect(() => new TestDatetimeValueObject('no-date')).toThrow();
    });
});
