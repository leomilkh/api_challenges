import { test, expect } from '../src/fixtures/index.js';
import { TodoBuilder } from '../src/builders/index.js';

test('POST /todos (201) creates a todo with the sent values', { tag: '@post' }, async ({ api }) => {
    const todo = new TodoBuilder().build();

    const { status, headers, body } = await api.todos.create(todo);

    expect(status).toBe(201);
    expect(body).toMatchObject(todo);
    expect(body.id).toEqual(expect.any(Number));
    expect(headers.location).toContain(String(body.id));
});

test('POST /todos (201) accepts the maximum title and description length', { tag: '@post' }, async ({ api }) => {
    const todo = new TodoBuilder().withTitleOfLength(50).withDescriptionOfLength(200).build();

    const { status, body } = await api.todos.create(todo);

    expect(status).toBe(201);
    expect(body.title).toHaveLength(50);
    expect(body.description).toHaveLength(200);
});

test('POST /todos (422) rejects a doneStatus that is not boolean', { tag: '@post' }, async ({ api }) => {
    const todo = new TodoBuilder().withInvalidDoneStatus().build();

    const { status, body } = await api.todos.create(todo);

    expect(status).toBe(422);
    expect(body.errorMessages.join(' ')).toContain('doneStatus should be BOOLEAN');
    const list = await api.todos.listAll();
    expect(list.body.todos.map((item) => item.title)).not.toContain(todo.title);
});

test('POST /todos (422) rejects a title longer than 50 characters', { tag: '@post' }, async ({ api }) => {
    const todo = new TodoBuilder().withTitleOfLength(51).build();

    const { status, body } = await api.todos.create(todo);

    expect(status).toBe(422);
    expect(body.errorMessages.join(' ')).toContain('Maximum allowable length exceeded for title');
});

test('POST /todos (422) rejects a description longer than 200 characters', { tag: '@post' }, async ({ api }) => {
    const todo = new TodoBuilder().withDescriptionOfLength(201).build();

    const { status, body } = await api.todos.create(todo);

    expect(status).toBe(422);
    expect(body.errorMessages.join(' ')).toContain('Maximum allowable length exceeded for description');
});

test('POST /todos (422) rejects a field that does not exist in a todo', { tag: '@post' }, async ({ api }) => {
    const todo = new TodoBuilder().withExtraField('priority').build();

    const { status, body } = await api.todos.create(todo);

    expect(status).toBe(422);
    expect(body.errorMessages.join(' ')).toContain('Could not find field: priority');
});

test('POST /todos (413) rejects a payload larger than the allowed size', { tag: '@post' }, async ({ api }) => {
    const todo = new TodoBuilder().withDescriptionOfLength(5001).build();

    const { status } = await api.todos.create(todo);

    expect(status).toBe(413);
    const list = await api.todos.listAll();
    expect(list.body.todos.map((item) => item.title)).not.toContain(todo.title);
});

test('POST /todos (409) rejects a new todo when the maximum of 20 is reached', { tag: '@post' }, async ({ api }) => {
    const result = await api.todos.createUntilLimit(() => new TodoBuilder().build());

    expect(result.status).toBe(409);
    const list = await api.todos.listAll();
    expect(list.body.todos).toHaveLength(20);
});

test('POST /todos/{id} (200) updates only the sent fields', { tag: '@post' }, async ({ api }) => {
    const todo = new TodoBuilder().build();
    const created = await api.todos.create(todo);
    const changes = new TodoBuilder().onlyTitle().build();

    const { status, body } = await api.todos.amend(created.body.id, changes);

    expect(status).toBe(200);
    expect(body).toMatchObject({
        id: created.body.id,
        title: changes.title,
        doneStatus: todo.doneStatus,
        description: todo.description,
    });
});

test('POST /todos/{id} (404) explains that the todo does not exist', { tag: '@post' }, async ({ api }) => {
    const id = 999999;
    const changes = new TodoBuilder().onlyTitle().build();

    const { status, body } = await api.todos.amend(id, changes);

    expect(status).toBe(404);
    expect(body.errorMessages).toContain(`No such todo entity instance with id == ${id} found`);
});

test('POST /todos (415) rejects an unsupported Content-Type', { tag: '@post' }, async ({ api }) => {
    const todo = new TodoBuilder().build();

    const { status } = await api.todos.create(JSON.stringify(todo), { headers: { 'content-type': 'bob' } });

    expect(status).toBe(415);
    const list = await api.todos.listAll();
    expect(list.body.todos.map((item) => item.title)).not.toContain(todo.title);
});

test('POST /todos (201) accepts and returns XML', { tag: '@post' }, async ({ api }) => {
    const builder = new TodoBuilder();
    const todo = builder.build();

    const { status, headers, body } = await api.todos.create(builder.buildXml(), {
        headers: { 'content-type': 'application/xml', accept: 'application/xml' },
    });

    expect(status).toBe(201);
    expect(headers['content-type']).toContain('xml');
    expect(body).toContain(`<title>${todo.title}</title>`);
});

test('POST /todos (201) accepts XML and returns JSON', { tag: '@post' }, async ({ api }) => {
    const builder = new TodoBuilder();
    const todo = builder.build();

    const { status, headers, body } = await api.todos.create(builder.buildXml(), {
        headers: { 'content-type': 'application/xml', accept: 'application/json' },
    });

    expect(status).toBe(201);
    expect(headers['content-type']).toContain('json');
    expect(body).toMatchObject(todo);
});