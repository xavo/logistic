import {StringValueObject} from '@shared/Domain/ValueObject/StringValueObject';
import {MotherCreator} from '@test/src/Shared/Mother/MotherCreator';

class TestStringValueObject extends StringValueObject {
    validate() {}
}

describe('StringValueObject', () => {
    it('debería crear un value object válido', () => {
        const value = MotherCreator.words(2);
        const vo = new TestStringValueObject(value);
        expect(vo.value).toBe(value);
    });
});
