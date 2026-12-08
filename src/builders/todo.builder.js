import { faker } from '@faker-js/faker';

export class TodoBuilder {
    constructor() {
        this.todo = {
            title: faker.lorem.words(3),
            doneStatus: false,
            description: faker.lorem.sentence(),
        };
    }

    withTitle() {
        this.todo.title = faker.lorem.words(3);
        return this;
    }

    withDescription() {
        this.todo.description = faker.lorem.sentence();
        return this;
    }

    withDoneStatus(doneStatus) {
        this.todo.doneStatus = doneStatus;
        return this;
    }

    withTitleOfLength(length) {
        this.todo.title = faker.string.alpha(length);
        return this;
    }

    withDescriptionOfLength(length) {
        this.todo.description = faker.string.alpha(length);
        return this;
    }

    withInvalidDoneStatus() {
        this.todo.doneStatus = faker.lorem.word();
        return this;
    }

    withExtraField(name) {
        this.todo[name] = faker.lorem.word();
        return this;
    }

    withId(id) {
        this.todo.id = id;
        return this;
    }

    withoutTitle() {
        delete this.todo.title;
        return this;
    }

    onlyTitle() {
        this.todo = { title: this.todo.title };
        return this;
    }

    build() {
        return { ...this.todo };
    }

    buildXml() {
        const { title, doneStatus, description } = this.todo;
        return `<todo><title>${title}</title><doneStatus>${doneStatus}</doneStatus><description>${description}</description></todo>`;
    }
}