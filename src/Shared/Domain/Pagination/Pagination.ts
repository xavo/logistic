import {Page} from './Page';
import {PageSize} from './PageSize';

export class Pagination {
    constructor(
        public readonly page: Page,
        public readonly pageSize: PageSize,
    ) {}

    static create(page?: number, pageSize?: number): Pagination {
        return new Pagination(
            new Page(page ?? 1),
            new PageSize(pageSize ?? 10),
        );
    }
    skip(): number {
        return this.pageSize.value * (this.page.value - 1);
    }
    take(): number {
        return this.pageSize.value;
    }
}
