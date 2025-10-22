import {IPrimitive} from './Primitive';
export interface CommandPayload extends IPrimitive {}

export type CommandPrimitives<T = CommandPayload> = {
    commandName: string;
    payload: T | null;
};
export abstract class Command<T extends CommandPayload = CommandPayload> {
    static readonly COMMAND_PREFIX = 'logistic.v1';
    static COMMAND_NAME: string;
    readonly payload: T;
    readonly commandName: string;
    constructor(commandName: string, payload: T) {
        this.commandName = commandName;
        this.payload = payload;
    }
}
export type CommandClass<T extends Command = Command> = {
    COMMAND_NAME: string;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    fromPrimitives: (primitives: any) => T;
};
