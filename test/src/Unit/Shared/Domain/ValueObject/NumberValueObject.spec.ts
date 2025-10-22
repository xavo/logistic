import {NumberValueObject} from '@shared/Domain/ValueObject/NumberValueObject';
import {MotherCreator} from '@test/src/Shared/Mother/MotherCreator';

class TestNumberValueObject extends NumberValueObject {}

describe('NumberValueObject', () => {
    it('debería crear un value object válido', () => {
        const num = MotherCreator.number(1, 100);
        const vo = new TestNumberValueObject(num);
        expect(vo.value).toBe(num);
    });

    it('debería lanzar error si el valor no es un número', () => {
        // @ts-expect-error: test de error de tipo
        expect(() => new TestNumberValueObject('no-es-numero')).toThrow();
    });
});
