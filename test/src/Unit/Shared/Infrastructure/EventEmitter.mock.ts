import {EventEmitter} from '@shared/Domain/EventEmitter';

export const EventEmitterMock: EventEmitter = {
    emit: jest.fn().mockImplementation(async () => {
        return;
    }),
};
