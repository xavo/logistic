import {Nullable} from '@shared/Domain/ValueObject/Nullable';

describe('Nullable', () => {
    it('debería aceptar un valor no nulo', () => {
        const value: Nullable<string> = 'test';
        expect(value).toBe('test');
    });
    it('debería aceptar un valor nulo', () => {
        const value: Nullable<string> = null;
        expect(value).toBeNull();
    });
});
