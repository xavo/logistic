import {UrlValueObject} from '@shared/Domain/ValueObject/UrlValueObject';
import {MotherCreator} from '@test/src/Shared/Mother/MotherCreator';

describe('UrlValueObject', () => {
    it('debería crear un value object válido', () => {
        const url = 'https://example.com/' + MotherCreator.words(2);
        const vo = new UrlValueObject(url);
        expect(vo.value).toBe(url);
    });

    it('debería lanzar error si la url es inválida', () => {
        expect(() => new UrlValueObject('not-a-url')).toThrow();
    });
});
