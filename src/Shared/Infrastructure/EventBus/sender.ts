export abstract class sender {
    abstract send(message: string): Promise<string>;
}
