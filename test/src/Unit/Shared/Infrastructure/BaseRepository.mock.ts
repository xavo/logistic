import {Entity, EntityProps} from '@shared/Domain/Entity';
import {BaseRepository} from '@shared/Domain/Repository/BaseRepository';

export const BaseRepositoryMock: jest.Mocked<
    BaseRepository<Entity<EntityProps>>
> = {
    create: jest.fn(),
    delete: jest.fn(),
    find: jest.fn(),
    search: jest.fn(),
    update: jest.fn(),
    findByCriteria: jest.fn(),
    count: jest.fn(),
    getAll: jest.fn(),
    deleteByCriteria: jest.fn(),
    findByGuid: jest.fn(),
    createMany: jest.fn(),
};
