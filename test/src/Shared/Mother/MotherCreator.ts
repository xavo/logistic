/* eslint-disable @typescript-eslint/no-explicit-any */
import {Faker, fakerES} from '@faker-js/faker';
import jwt from 'jsonwebtoken';

export class MotherCreator {
    static random(): Faker {
        return fakerES;
    }

    static fileName(): string {
        return this.random().system.commonFileName('pdf');
    }

    static words(count?: number): string {
        return this.random().lorem.words(count);
    }

    static text(): string {
        return this.random().lorem.paragraphs();
    }

    static number(min?: number, max?: number): number {
        return this.random().number.int({
            min: min ?? 0,
            max: max ?? 10,
        });
    }

    static uuid(): string {
        return this.random().string.uuid();
    }

    static email(): string {
        return this.random().internet.email();
    }

    static password(): string {
        return this.random().internet.password();
    }

    static firstname(): string {
        return this.random().person.firstName();
    }

    static lastname(): string {
        return this.random().person.lastName();
    }

    static postcode(): string {
        return this.random().location.zipCode('#####');
    }

    static city(): string {
        return this.random().location.city();
    }

    static province(): string {
        return this.random().location.state();
    }

    static token(): string {
        return jwt.sign({userId: 'test'}, 'jwt-secret');
    }

    static dateRandom(): Date {
        return this.random().date.anytime();
    }

    static dateFuture(): Date {
        return this.random().date.future();
    }

    static datePast(): Date {
        return this.random().date.past();
    }

    static dateNow(): Date {
        return this.random().date.recent();
    }

    static boolean(): boolean {
        return this.random().datatype.boolean();
    }

    static year(): string {
        return this.datePast().getFullYear().toString();
    }
    static randomFromArray(array: any[]): any {
        return array[this.number(0, array.length - 1)];
    }
}
