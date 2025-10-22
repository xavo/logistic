import {BaseRepository} from '@shared/Domain/Repository/BaseRepository';
import {BaseRepositoryMock} from '../Shared/Infrastructure/BaseRepository.mock';
import {Health} from 'src/logistic/Health/Domain/Health';

export const HealthRepositoryMock = BaseRepositoryMock as jest.Mocked<
    BaseRepository<Health>
>;
