import {ValueObject} from '@shared/Domain/ValueObject/ValueObject';
import {MotherCreator} from '@test/src/Shared/Mother/MotherCreator';

class TestValueObject extends ValueObject<string> {
    validate() {}
    toString(): string {
        return this.value;
    }
}

describe('ValueObject', () => {
    it('debería comparar igualdad correctamente', () => {
        const value = MotherCreator.words(2);
        const vo1 = new TestValueObject(value);
        const vo2 = new TestValueObject(value);
        expect(vo1.equals(vo2)).toBe(true);
    });

    it('debería convertir a string correctamente', () => {
        const value = MotherCreator.words(2);
        const vo = new TestValueObject(value);
        expect(vo.toString()).toBe(value);
    });
});
