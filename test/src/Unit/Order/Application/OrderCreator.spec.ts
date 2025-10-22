import {OrderCreator} from '@logistic/order/Application/creator/OrderCreator';
import {OrderId} from '@logistic/order/Domain/ValueObject/OrderId';
import {Address} from '@logistic/order/Domain/ValueObject/Address';
import {Country} from '@logistic/order/Domain/ValueObject/Country';
import {OrderRepository} from '@logistic/order/Domain/OrderRepository';
import {ShippingProviderRepository} from '@logistic/order/Domain/ShippingProviderRepository';
import {LabelGenerator} from '@logistic/order/Domain/LabelGenerator';
import {ShippingProvider} from '@logistic/order/Domain/ShippingProvider';
import {Label} from '@logistic/order/Domain/Label';
import {TrackingNumber} from '@logistic/order/Domain/ValueObject/TrackingNumber';
import {LabelUrl} from '@logistic/order/Domain/ValueObject/LabelUrl';
import {CreatedAt} from '@logistic/order/Domain/ValueObject/CreatedAt';
import {DuplicateEntryError} from '@shared/Domain/Error/DuplicateEntryError';
import {NotFoundError} from '@shared/Domain/Error/NotFoundError';

describe('OrderCreator', () => {
    let orderCreator: OrderCreator;
    let mockOrderRepository: jest.Mocked<OrderRepository>;
    let mockShippingProviderRepository: jest.Mocked<ShippingProviderRepository>;
    let mockLabelGenerator: jest.Mocked<LabelGenerator>;

    beforeEach(() => {
        mockOrderRepository = {
            count: jest.fn(),
            create: jest.fn(),
            find: jest.fn(),
            save: jest.fn(),
            delete: jest.fn(),
        } as unknown as jest.Mocked<OrderRepository>;

        mockShippingProviderRepository = {
            findByBestCost: jest.fn(),
            find: jest.fn(),
            save: jest.fn(),
            delete: jest.fn(),
        } as unknown as jest.Mocked<ShippingProviderRepository>;

        mockLabelGenerator = {
            generate: jest.fn(),
        } as jest.Mocked<LabelGenerator>;

        orderCreator = new OrderCreator(
            mockOrderRepository,
            mockShippingProviderRepository,
            mockLabelGenerator,
        );
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('execute', () => {
        it('debería crear una orden exitosamente', async () => {
            // Arrange
            const orderId = new OrderId('123e4567-e89b-12d3-a456-426614174000');
            const address = new Address('123 Test Street, Madrid');
            const country = new Country('ES');

            const mockShippingProvider = {
                id: {value: 'provider-123'},
                name: {value: 'Test Provider'},
                costEurope: {value: 10.5},
                costWorldwide: {value: 25},
                createdAt: {value: '2024-01-01T00:00:00Z'},
            } as unknown as ShippingProvider;

            const mockLabel = {
                id: new TrackingNumber('TRK123'),
                labelUrl: new LabelUrl('https://example.com/label'),
                createdAt: new CreatedAt('2024-01-01T00:00:00Z'),
            } as Label;

            mockOrderRepository.count.mockResolvedValue(0);
            mockShippingProviderRepository.findByBestCost.mockResolvedValue(
                mockShippingProvider,
            );
            mockLabelGenerator.generate.mockResolvedValue(mockLabel);
            mockOrderRepository.create.mockResolvedValue();

            // Act
            const result = await orderCreator.execute(
                orderId,
                address,
                country,
            );

            // Assert
            expect(result).toBeDefined();
            expect(mockOrderRepository.count).toHaveBeenCalledWith(
                expect.objectContaining({
                    filters: expect.objectContaining({
                        filters: [
                            {
                                field: 'id',
                                operator: 'EQUAL',
                                value: orderId.value,
                            },
                        ],
                    }),
                }),
            );
            expect(
                mockShippingProviderRepository.findByBestCost,
            ).toHaveBeenCalledWith(country);
            expect(mockLabelGenerator.generate).toHaveBeenCalledWith(
                mockShippingProvider,
            );
            expect(mockOrderRepository.create).toHaveBeenCalledWith(
                expect.objectContaining({
                    id: orderId,
                    address: address,
                    country: country,
                }),
            );
        });

        it('debería lanzar DuplicateEntryError cuando la orden ya existe', async () => {
            // Arrange
            const orderId = new OrderId('123e4567-e89b-12d3-a456-426614174000');
            const address = new Address('123 Test Street, Madrid');
            const country = new Country('ES');

            mockOrderRepository.count.mockResolvedValue(1);

            // Act & Assert
            await expect(
                orderCreator.execute(orderId, address, country),
            ).rejects.toThrow(DuplicateEntryError);
            await expect(
                orderCreator.execute(orderId, address, country),
            ).rejects.toThrow(`Order already exists with id: ${orderId.value}`);

            expect(mockOrderRepository.count).toHaveBeenCalledTimes(2);
            expect(
                mockShippingProviderRepository.findByBestCost,
            ).not.toHaveBeenCalled();
            expect(mockLabelGenerator.generate).not.toHaveBeenCalled();
            expect(mockOrderRepository.create).not.toHaveBeenCalled();
        });

        it('debería lanzar NotFoundError cuando no se encuentra proveedor de envío', async () => {
            // Arrange
            const orderId = new OrderId('123e4567-e89b-12d3-a456-426614174000');
            const address = new Address('123 Test Street, Madrid');
            const country = new Country('ES');

            mockOrderRepository.count.mockResolvedValue(0);
            mockShippingProviderRepository.findByBestCost.mockResolvedValue(
                null,
            );

            // Act & Assert
            await expect(
                orderCreator.execute(orderId, address, country),
            ).rejects.toThrow(NotFoundError);
            await expect(
                orderCreator.execute(orderId, address, country),
            ).rejects.toThrow(
                `Shipping provider not found for country: ${country.value}`,
            );

            expect(mockOrderRepository.count).toHaveBeenCalledTimes(2);
            expect(
                mockShippingProviderRepository.findByBestCost,
            ).toHaveBeenCalledTimes(2);
            expect(mockLabelGenerator.generate).not.toHaveBeenCalled();
            expect(mockOrderRepository.create).not.toHaveBeenCalled();
        });

        it('debería propagar errores del repositorio de órdenes', async () => {
            // Arrange
            const orderId = new OrderId('123e4567-e89b-12d3-a456-426614174000');
            const address = new Address('123 Test Street, Madrid');
            const country = new Country('ES');
            const repositoryError = new Error('Database connection failed');

            mockOrderRepository.count.mockRejectedValue(repositoryError);

            // Act & Assert
            await expect(
                orderCreator.execute(orderId, address, country),
            ).rejects.toThrow(repositoryError);

            expect(mockOrderRepository.count).toHaveBeenCalledTimes(1);
            expect(
                mockShippingProviderRepository.findByBestCost,
            ).not.toHaveBeenCalled();
            expect(mockLabelGenerator.generate).not.toHaveBeenCalled();
            expect(mockOrderRepository.create).not.toHaveBeenCalled();
        });

        it('debería propagar errores del repositorio de proveedores de envío', async () => {
            // Arrange
            const orderId = new OrderId('123e4567-e89b-12d3-a456-426614174000');
            const address = new Address('123 Test Street, Madrid');
            const country = new Country('ES');
            const repositoryError = new Error(
                'Shipping provider service unavailable',
            );

            mockOrderRepository.count.mockResolvedValue(0);
            mockShippingProviderRepository.findByBestCost.mockRejectedValue(
                repositoryError,
            );

            // Act & Assert
            await expect(
                orderCreator.execute(orderId, address, country),
            ).rejects.toThrow(repositoryError);

            expect(mockOrderRepository.count).toHaveBeenCalledTimes(1);
            expect(
                mockShippingProviderRepository.findByBestCost,
            ).toHaveBeenCalledTimes(1);
            expect(mockLabelGenerator.generate).not.toHaveBeenCalled();
            expect(mockOrderRepository.create).not.toHaveBeenCalled();
        });

        it('debería propagar errores del generador de etiquetas', async () => {
            // Arrange
            const orderId = new OrderId('123e4567-e89b-12d3-a456-426614174000');
            const address = new Address('123 Test Street, Madrid');
            const country = new Country('ES');
            const labelError = new Error('Label generation failed');

            const mockShippingProvider = {
                id: {value: 'provider-123'},
                name: {value: 'Test Provider'},
            } as unknown as ShippingProvider;

            mockOrderRepository.count.mockResolvedValue(0);
            mockShippingProviderRepository.findByBestCost.mockResolvedValue(
                mockShippingProvider,
            );
            mockLabelGenerator.generate.mockRejectedValue(labelError);

            // Act & Assert
            await expect(
                orderCreator.execute(orderId, address, country),
            ).rejects.toThrow(labelError);

            expect(mockOrderRepository.count).toHaveBeenCalledTimes(1);
            expect(
                mockShippingProviderRepository.findByBestCost,
            ).toHaveBeenCalledTimes(1);
            expect(mockLabelGenerator.generate).toHaveBeenCalledTimes(1);
            expect(mockOrderRepository.create).not.toHaveBeenCalled();
        });

        it('debería propagar errores al crear la orden en el repositorio', async () => {
            // Arrange
            const orderId = new OrderId('123e4567-e89b-12d3-a456-426614174000');
            const address = new Address('123 Test Street, Madrid');
            const country = new Country('ES');
            const createError = new Error('Failed to save order');

            const mockShippingProvider = {
                id: {value: 'provider-123'},
                name: {value: 'Test Provider'},
            } as unknown as ShippingProvider;

            const mockLabel = {
                id: new TrackingNumber('TRK123'),
                labelUrl: new LabelUrl('https://example.com/label'),
                createdAt: new CreatedAt('2024-01-01T00:00:00Z'),
            } as Label;

            mockOrderRepository.count.mockResolvedValue(0);
            mockShippingProviderRepository.findByBestCost.mockResolvedValue(
                mockShippingProvider,
            );
            mockLabelGenerator.generate.mockResolvedValue(mockLabel);
            mockOrderRepository.create.mockRejectedValue(createError);

            // Act & Assert
            await expect(
                orderCreator.execute(orderId, address, country),
            ).rejects.toThrow(createError);

            expect(mockOrderRepository.count).toHaveBeenCalledTimes(1);
            expect(
                mockShippingProviderRepository.findByBestCost,
            ).toHaveBeenCalledTimes(1);
            expect(mockLabelGenerator.generate).toHaveBeenCalledTimes(1);
            expect(mockOrderRepository.create).toHaveBeenCalledTimes(1);
        });
    });
});
