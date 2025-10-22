import {Logger} from '@shared/Domain/Logger';

export const LoggerMock: Logger = {
    error: jest.fn(),
    debug: jest.fn(),
    info: jest.fn(),
    warn: jest.fn(),
};
