import { faker } from '@faker-js/faker';

export class NoteBuilder {
    constructor() {
        this.note = { note: faker.lorem.sentence() };
    }

    build() {
        return { ...this.note };
    }
}