import {Test, TestingModule} from '@nestjs/testing';
import {EventEmitterMock} from '../Shared/Infrastructure/EventEmitter.mock';
import {UserCaseMockMother} from '../Shared/Application/UseCaseMockMother';
import {HealthAdapter} from '@logistic/Health/Application/HealthAdapter';
import {HealthChecker} from '@logistic/Health/Application/HealthChecker';

describe('HealthAdapter', () => {
    const {mock, spy} = UserCaseMockMother.create();
    const emitSpy = jest.spyOn(EventEmitterMock, 'emit');

    let adapter: HealthAdapter;
    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [
                {
                    provide: HealthAdapter,
                    useFactory: (checker: HealthChecker): HealthAdapter =>
                        new HealthAdapter(checker),
                    inject: [HealthChecker],
                },
                {
                    provide: HealthChecker,
                    useValue: mock,
                },
            ],
        }).compile();

        adapter = module.get<HealthAdapter>(HealthAdapter);
    });

    afterEach(() => {
        spy.mockClear();
        emitSpy.mockClear();
    });
    it('debería crear e inicializar correctamente', () => {
        expect(adapter).toBeDefined();
        expect(adapter).toBeInstanceOf(HealthAdapter);
    });

    it('debería ejecutar correctamente la función process', async () => {
        spy.mockReturnValue(Promise.resolve());

        await adapter.process();

        expect(spy).toHaveBeenCalledTimes(1);
    });

    it('debería manejar errores del HealthDbCreator', async () => {
        spy.mockRejectedValue(new Error('Error'));
        await expect(adapter.process()).rejects.toThrow('Error');
    });
});
