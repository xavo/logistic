import {Test, TestingModule} from '@nestjs/testing';
import {HealthRepositoryMock} from '../HealthRepository.mock';
import {HealthChecker} from '@logistic/Health/Application/HealthChecker';
import {HealthRepository} from '@logistic/Health/Domain/HealthRepository';

describe('HealthChecker', () => {
    let useCase: HealthChecker;

    const createSpy: jest.SpyInstance = jest.spyOn(
        HealthRepositoryMock,
        'create',
    );

    const deleteSpy: jest.SpyInstance = jest.spyOn(
        HealthRepositoryMock,
        'delete',
    );

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [
                {
                    provide: HealthChecker,
                    useFactory: (repository: HealthRepository): HealthChecker =>
                        new HealthChecker(repository),
                    inject: ['HealthRepository'],
                },
                {
                    provide: 'HealthRepository',
                    useValue: HealthRepositoryMock,
                },
            ],
        }).compile();

        useCase = module.get<HealthChecker>(HealthChecker);
    });

    afterEach(() => {
        createSpy.mockClear();
        deleteSpy.mockClear();
    });

    it('debería estar definido', () => {
        expect(useCase).toBeDefined();
        expect(useCase).toBeInstanceOf(HealthChecker);
    });

    it('debería ejecutar y generar respuesta correctamente', async () => {
        createSpy.mockResolvedValue(Promise.resolve());
        deleteSpy.mockResolvedValue(Promise.resolve());

        await useCase.execute();

        expect(createSpy).toHaveBeenCalledTimes(1);
        expect(deleteSpy).toHaveBeenCalledTimes(1);
    });

    it('debería manejar errores', async () => {
        createSpy.mockRejectedValue(new Error('Error'));
        await expect(useCase.execute()).rejects.toThrow('Error');
    });
});
