export interface MockInterface {
    execute: jest.Mock;
}
export class UserCaseMockMother {
    static create(): {mock: MockInterface; spy: jest.SpyInstance} {
        const mock = {
            execute: jest.fn(),
        };
        const spy: jest.SpyInstance = jest.spyOn(mock, 'execute');
        return {mock, spy};
    }
}
