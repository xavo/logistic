import {JwtValueObject} from '@shared/Domain/ValueObject/JwtValueObject';
import {MotherCreator} from '@test/src/Shared/Mother/MotherCreator';

describe('JwtValueObject', () => {
    it('debería crear un value object válido', () => {
        const token = MotherCreator.token();
        const vo = new JwtValueObject(token);
        expect(vo.value).toBe(token);
    });

    it('debería lanzar error si el token es vacío', () => {
        expect(() => new JwtValueObject('')).toThrow();
    });
});
