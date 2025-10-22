import {BooleanValueObject} from '@shared/Domain/ValueObject/BooleanValueObject';
import {MotherCreator} from '@test/src/Shared/Mother/MotherCreator';

class TestBooleanValueObject extends BooleanValueObject {}

describe('BooleanValueObject', () => {
    it('debería crear un value object válido con true o false', () => {
        const value = MotherCreator.boolean();
        const vo = new TestBooleanValueObject(value);
        expect(vo.value).toBe(value);
    });
    it('debería lanzar error si el valor no es booleano', () => {
        expect(
            () => new TestBooleanValueObject('no-bool' as unknown as boolean),
        ).toThrow();
    });
});
