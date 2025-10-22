import {UuidValueObject} from '@shared/Domain/ValueObject/UuidValueObject';
import {MotherCreator} from '@test/src/Shared/Mother/MotherCreator';

describe('UuidValueObject', () => {
    it('debería crear un value object válido', () => {
        const uuid = MotherCreator.uuid();
        const vo = new UuidValueObject(uuid);
        expect(vo.value).toBe(uuid);
    });

    it('debería lanzar error si el uuid es inválido', () => {
        expect(() => new UuidValueObject('not-a-uuid')).toThrow();
    });
    it('debería ser un value object válido', () => {
        const uuid = 'Xf22d2e0-c453-11e9-b38f-7b555c1bc2cb';
        const vo = new UuidValueObject(uuid);
        expect(vo.value).toBe(uuid);
    });
});
