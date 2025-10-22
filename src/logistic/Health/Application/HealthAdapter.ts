import {HealthChecker} from './HealthChecker';
import {HealthPort} from './HealthPort';

export class HealthAdapter implements HealthPort {
    constructor(readonly checker: HealthChecker) {}

    async process(): Promise<void> {
        await this.checker.execute();
    }
}
