import {DecimalValueObject} from '@shared/Domain/ValueObject/DecimalValueObject';
import {MotherCreator} from '@test/src/Shared/Mother/MotherCreator';

class TestDecimalValueObject extends DecimalValueObject {}

describe('DecimalValueObject', () => {
    it('debería crear un value object válido', () => {
        const num = MotherCreator.number(1, 100) + 0.5;
        const vo = new TestDecimalValueObject(num);
        expect(vo.value).toBe(num);
    });
    it('debería lanzar error si el valor no es un número', () => {
        // @ts-expect-error: test de error de tipo
        expect(() => new TestDecimalValueObject('no-decimal')).toThrow();
    });
});
