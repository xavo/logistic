import {EnumValueObject} from '@shared/Domain/ValueObject/EnumValueObject';

class TestEnumValueObject extends EnumValueObject<string> {
    validValues = ['A', 'B', 'C'];
    constructor(value: string) {
        super(value, ['A', 'B', 'C']);
    }
}

const validValues = ['A', 'B', 'C'];

describe('EnumValueObject', () => {
    it('debería crear un value object válido para cada valor permitido', () => {
        validValues.forEach((value) => {
            const vo = new TestEnumValueObject(value);
            expect(vo.value).toBe(value);
        });
    });

    it('debería lanzar error si el valor no es válido', () => {
        expect(() => new TestEnumValueObject('Z')).toThrow();
    });
});
