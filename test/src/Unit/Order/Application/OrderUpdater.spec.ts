import {OrderUpdater} from '@logistic/order/Application/updater/OrderUpdater';
import {OrderId} from '@logistic/order/Domain/ValueObject/OrderId';
import {OrderStatus} from '@logistic/order/Domain/ValueObject/OrderStatus';
import {OrderRepository} from '@logistic/order/Domain/OrderRepository';
import {Order} from '@logistic/order/Domain/Order';
import {TrackingNumber} from '@logistic/order/Domain/ValueObject/TrackingNumber';
import {LabelUrl} from '@logistic/order/Domain/ValueObject/LabelUrl';
import {ShippingProviderId} from '@logistic/order/Domain/ValueObject/ShipingProviderId';
import {ShippingProvider} from '@logistic/order/Domain/ShippingProvider';
import {Address} from '@logistic/order/Domain/ValueObject/Address';
import {Country} from '@logistic/order/Domain/ValueObject/Country';
import {CreatedAt} from '@logistic/order/Domain/ValueObject/CreatedAt';
import {NotFoundError} from '@shared/Domain/Error/NotFoundError';

describe('OrderUpdater', () => {
    let orderUpdater: OrderUpdater;
    let mockOrderRepository: jest.Mocked<OrderRepository>;

    beforeEach(() => {
        mockOrderRepository = {
            find: jest.fn(),
            update: jest.fn(),
            save: jest.fn(),
            delete: jest.fn(),
        } as unknown as jest.Mocked<OrderRepository>;

        orderUpdater = new OrderUpdater(mockOrderRepository);
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('execute', () => {
        it('debería actualizar una orden exitosamente', async () => {
            // Arrange
            const orderId = new OrderId('123e4567-e89b-12d3-a456-426614174000');
            const newStatus = OrderStatus.shipped();

            const mockOrder = {
                id: orderId,
                status: OrderStatus.pending(),
                trackingNumber: new TrackingNumber('TRK123'),
                labelUrl: new LabelUrl('https://example.com/label'),
                shippingProviderId: new ShippingProviderId('provider-123'),
                shippingProvider: {
                    id: {value: 'provider-123'},
                    name: {value: 'Test Provider'},
                } as unknown as ShippingProvider,
                address: new Address('123 Test Street, Madrid'),
                country: new Country('ES'),
                createdAt: new CreatedAt('2024-01-01T00:00:00Z'),
            } as unknown as Order;

            const mockUpdatedOrder = {
                id: orderId,
                status: newStatus,
                trackingNumber: mockOrder.trackingNumber,
                labelUrl: mockOrder.labelUrl,
                shippingProviderId: mockOrder.shippingProviderId,
                shippingProvider: mockOrder.shippingProvider,
                address: mockOrder.address,
                country: mockOrder.country,
                createdAt: mockOrder.createdAt,
            } as unknown as Order;

            mockOrderRepository.find.mockResolvedValue(mockOrder);
            mockOrderRepository.update.mockResolvedValue();

            // Mock del método estático Order.update
            jest.spyOn(Order, 'update').mockReturnValue(mockUpdatedOrder);

            // Act
            await orderUpdater.execute(orderId, newStatus);

            // Assert
            expect(mockOrderRepository.find).toHaveBeenCalledWith(orderId);
            expect(mockOrderRepository.find).toHaveBeenCalledTimes(1);
            expect(Order.update).toHaveBeenCalledWith(
                orderId,
                newStatus,
                mockOrder.trackingNumber,
                mockOrder.labelUrl,
                mockOrder.shippingProviderId,
                mockOrder.shippingProvider,
                mockOrder.address,
                mockOrder.country,
                mockOrder.createdAt,
            );
            expect(mockOrderRepository.update).toHaveBeenCalledWith(
                orderId,
                mockUpdatedOrder,
            );
            expect(mockOrderRepository.update).toHaveBeenCalledTimes(1);
        });

        it('debería lanzar NotFoundError cuando la orden no se encuentra', async () => {
            // Arrange
            const orderId = new OrderId('123e4567-e89b-12d3-a456-426614174000');
            const newStatus = OrderStatus.shipped();

            mockOrderRepository.find.mockResolvedValue(null);

            // Act & Assert
            await expect(
                orderUpdater.execute(orderId, newStatus),
            ).rejects.toThrow(NotFoundError);
            await expect(
                orderUpdater.execute(orderId, newStatus),
            ).rejects.toThrow('Order not found');

            expect(mockOrderRepository.find).toHaveBeenCalledWith(orderId);
            expect(mockOrderRepository.find).toHaveBeenCalledTimes(2);
            expect(mockOrderRepository.update).not.toHaveBeenCalled();
        });

        it('debería lanzar NotFoundError cuando el repositorio retorna null', async () => {
            // Arrange
            const orderId = new OrderId('123e4567-e89b-12d3-a456-426614174000');
            const newStatus = OrderStatus.delivered();

            mockOrderRepository.find.mockResolvedValue(null);

            // Act & Assert
            await expect(
                orderUpdater.execute(orderId, newStatus),
            ).rejects.toThrow(NotFoundError);
            await expect(
                orderUpdater.execute(orderId, newStatus),
            ).rejects.toThrow('Order not found');

            expect(mockOrderRepository.find).toHaveBeenCalledWith(orderId);
            expect(mockOrderRepository.find).toHaveBeenCalledTimes(2);
            expect(mockOrderRepository.update).not.toHaveBeenCalled();
        });

        it('debería propagar errores del repositorio al buscar la orden', async () => {
            // Arrange
            const orderId = new OrderId('123e4567-e89b-12d3-a456-426614174000');
            const newStatus = OrderStatus.processing();
            const repositoryError = new Error('Database connection failed');

            mockOrderRepository.find.mockRejectedValue(repositoryError);

            // Act & Assert
            await expect(
                orderUpdater.execute(orderId, newStatus),
            ).rejects.toThrow(repositoryError);

            expect(mockOrderRepository.find).toHaveBeenCalledWith(orderId);
            expect(mockOrderRepository.find).toHaveBeenCalledTimes(1);
            expect(mockOrderRepository.update).not.toHaveBeenCalled();
        });

        it('debería propagar errores del repositorio al actualizar la orden', async () => {
            // Arrange
            const orderId = new OrderId('123e4567-e89b-12d3-a456-426614174000');
            const newStatus = OrderStatus.cancelled();

            const mockOrder = {
                id: orderId,
                status: OrderStatus.pending(),
                trackingNumber: new TrackingNumber('TRK123'),
                labelUrl: new LabelUrl('https://example.com/label'),
                shippingProviderId: new ShippingProviderId('provider-123'),
                shippingProvider: {
                    id: {value: 'provider-123'},
                    name: {value: 'Test Provider'},
                } as unknown as ShippingProvider,
                address: new Address('123 Test Street, Madrid'),
                country: new Country('ES'),
                createdAt: new CreatedAt('2024-01-01T00:00:00Z'),
            } as unknown as Order;

            const mockUpdatedOrder = {
                id: orderId,
                status: newStatus,
                trackingNumber: mockOrder.trackingNumber,
                labelUrl: mockOrder.labelUrl,
                shippingProviderId: mockOrder.shippingProviderId,
                shippingProvider: mockOrder.shippingProvider,
                address: mockOrder.address,
                country: mockOrder.country,
                createdAt: mockOrder.createdAt,
            } as unknown as Order;

            const updateError = new Error('Failed to update order');

            mockOrderRepository.find.mockResolvedValue(mockOrder);
            mockOrderRepository.update.mockRejectedValue(updateError);

            // Mock del método estático Order.update
            jest.spyOn(Order, 'update').mockReturnValue(mockUpdatedOrder);

            // Act & Assert
            await expect(
                orderUpdater.execute(orderId, newStatus),
            ).rejects.toThrow(updateError);

            expect(mockOrderRepository.find).toHaveBeenCalledWith(orderId);
            expect(mockOrderRepository.find).toHaveBeenCalledTimes(1);
            expect(Order.update).toHaveBeenCalledWith(
                orderId,
                newStatus,
                mockOrder.trackingNumber,
                mockOrder.labelUrl,
                mockOrder.shippingProviderId,
                mockOrder.shippingProvider,
                mockOrder.address,
                mockOrder.country,
                mockOrder.createdAt,
            );
            expect(mockOrderRepository.update).toHaveBeenCalledWith(
                orderId,
                mockUpdatedOrder,
            );
            expect(mockOrderRepository.update).toHaveBeenCalledTimes(1);
        });

        it('debería funcionar con diferentes estados de orden', async () => {
            // Arrange
            const orderId = new OrderId('123e4567-e89b-12d3-a456-426614174000');
            const testCases = [
                OrderStatus.pending(),
                OrderStatus.processing(),
                OrderStatus.shipped(),
                OrderStatus.delivered(),
                OrderStatus.cancelled(),
            ];

            const mockOrder = {
                id: orderId,
                status: OrderStatus.pending(),
                trackingNumber: new TrackingNumber('TRK123'),
                labelUrl: new LabelUrl('https://example.com/label'),
                shippingProviderId: new ShippingProviderId('provider-123'),
                shippingProvider: {
                    id: {value: 'provider-123'},
                    name: {value: 'Test Provider'},
                } as unknown as ShippingProvider,
                address: new Address('123 Test Street, Madrid'),
                country: new Country('ES'),
                createdAt: new CreatedAt('2024-01-01T00:00:00Z'),
            } as unknown as Order;

            mockOrderRepository.find.mockResolvedValue(mockOrder);
            mockOrderRepository.update.mockResolvedValue();

            // Mock del método estático Order.update
            jest.spyOn(Order, 'update').mockReturnValue(mockOrder);

            // Act & Assert
            for (const status of testCases) {
                await orderUpdater.execute(orderId, status);

                expect(Order.update).toHaveBeenCalledWith(
                    orderId,
                    status,
                    mockOrder.trackingNumber,
                    mockOrder.labelUrl,
                    mockOrder.shippingProviderId,
                    mockOrder.shippingProvider,
                    mockOrder.address,
                    mockOrder.country,
                    mockOrder.createdAt,
                );
            }

            expect(mockOrderRepository.find).toHaveBeenCalledTimes(
                testCases.length,
            );
            expect(mockOrderRepository.update).toHaveBeenCalledTimes(
                testCases.length,
            );
        });
    });
});
