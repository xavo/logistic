import {Health} from '../Domain/Health';
import {HealthRepository} from '../Domain/HealthRepository';

export class HealthChecker {
    constructor(private repository: HealthRepository) {}

    async execute(): Promise<void> {
        const aggregate = Health.create();
        await this.repository.create(aggregate);
        await this.repository.delete(aggregate);
    }
}
