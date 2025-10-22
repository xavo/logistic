import {OrderFinder} from '@logistic/order/Application/finder/OrderFinder';
import {OrderId} from '@logistic/order/Domain/ValueObject/OrderId';
import {OrderRepository} from '@logistic/order/Domain/OrderRepository';
import {Order} from '@logistic/order/Domain/Order';
import {NotFoundError} from '@shared/Domain/Error/NotFoundError';

describe('OrderFinder', () => {
    let orderFinder: OrderFinder;
    let mockOrderRepository: jest.Mocked<OrderRepository>;

    beforeEach(() => {
        mockOrderRepository = {
            find: jest.fn(),
            save: jest.fn(),
            delete: jest.fn(),
        } as unknown as jest.Mocked<OrderRepository>;

        orderFinder = new OrderFinder(mockOrderRepository);
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('execute', () => {
        it('debería retornar la orden cuando se encuentra en el repositorio', async () => {
            // Arrange
            const orderId = new OrderId('123e4567-e89b-12d3-a456-426614174000');
            const mockOrder = {
                id: orderId,
                status: {value: 'pending'},
                trackingNumber: {value: 'TRK123'},
                labelUrl: {value: 'https://example.com/label'},
                shippingProviderId: {value: 'provider-123'},
                shippingProvider: {name: {value: 'Test Provider'}},
                address: {value: '123 Test Street'},
                country: {value: 'Spain'},
                createdAt: {value: '2024-01-01T00:00:00Z'},
            } as unknown as Order;

            mockOrderRepository.find.mockResolvedValue(mockOrder);

            // Act
            const result = await orderFinder.execute(orderId);

            // Assert
            expect(result).toBe(mockOrder);
            expect(mockOrderRepository.find).toHaveBeenCalledWith(orderId);
            expect(mockOrderRepository.find).toHaveBeenCalledTimes(1);
        });

        it('debería lanzar NotFoundError cuando la orden no se encuentra en el repositorio', async () => {
            // Arrange
            const orderId = new OrderId('123e4567-e89b-12d3-a456-426614174000');
            mockOrderRepository.find.mockResolvedValue(null);

            // Act & Assert
            await expect(orderFinder.execute(orderId)).rejects.toThrow(
                NotFoundError,
            );
            await expect(orderFinder.execute(orderId)).rejects.toThrow(
                'Order not found',
            );

            expect(mockOrderRepository.find).toHaveBeenCalledWith(orderId);
            expect(mockOrderRepository.find).toHaveBeenCalledTimes(2);
        });

        it('debería lanzar NotFoundError cuando el repositorio retorna null', async () => {
            // Arrange
            const orderId = new OrderId('123e4567-e89b-12d3-a456-426614174000');
            mockOrderRepository.find.mockResolvedValue(null);

            // Act & Assert
            await expect(orderFinder.execute(orderId)).rejects.toThrow(
                NotFoundError,
            );
            await expect(orderFinder.execute(orderId)).rejects.toThrow(
                'Order not found',
            );

            expect(mockOrderRepository.find).toHaveBeenCalledWith(orderId);
            expect(mockOrderRepository.find).toHaveBeenCalledTimes(2);
        });

        it('debería propagar errores del repositorio', async () => {
            // Arrange
            const orderId = new OrderId('123e4567-e89b-12d3-a456-426614174000');
            const repositoryError = new Error('Database connection failed');
            mockOrderRepository.find.mockRejectedValue(repositoryError);

            // Act & Assert
            await expect(orderFinder.execute(orderId)).rejects.toThrow(
                repositoryError,
            );
            expect(mockOrderRepository.find).toHaveBeenCalledWith(orderId);
            expect(mockOrderRepository.find).toHaveBeenCalledTimes(1);
        });
    });
});
