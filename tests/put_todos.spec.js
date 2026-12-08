import { test, expect } from '../src/fixtures/index.js';
import { TodoBuilder } from '../src/builders/index.js';

test('PUT /todos/{id} (200) replaces all fields of a todo', { tag: '@put' }, async ({ api }) => {
    const created = await api.todos.create(new TodoBuilder().build());
    const replacement = new TodoBuilder().withDoneStatus(true).build();

    const { status, body } = await api.todos.replace(created.body.id, replacement);

    expect(status).toBe(200);
    expect(body).toMatchObject({ id: created.body.id, ...replacement });
});

test('PUT /todos/{id} (200) accepts a payload with only the mandatory title', { tag: '@put' }, async ({ api }) => {
    const created = await api.todos.create(new TodoBuilder().build());
    const replacement = new TodoBuilder().onlyTitle().build();

    const { status, body } = await api.todos.replace(created.body.id, replacement);

    expect(status).toBe(200);
    expect(body).toMatchObject({ id: created.body.id, title: replacement.title });
});

test('PUT /todos/{id} (422) rejects a payload without a title', { tag: '@put' }, async ({ api }) => {
    const todo = new TodoBuilder().build();
    const created = await api.todos.create(todo);
    const invalid = new TodoBuilder().withoutTitle().build();

    const { status, body } = await api.todos.replace(created.body.id, invalid);

    expect(status).toBe(422);
    expect(body.errorMessages).toContain('Failed Validation: title : field is mandatory');
    const current = await api.todos.get(created.body.id);
    expect(current.body.todos[0].title).toBe(todo.title);
});

test('PUT /todos/{id} (422) does not allow changing the id', { tag: '@put' }, async ({ api }) => {
    const created = await api.todos.create(new TodoBuilder().build());
    const newId = created.body.id + 1;
    const payload = new TodoBuilder().withId(newId).build();

    const { status, body } = await api.todos.replace(created.body.id, payload);

    expect(status).toBe(422);
    expect(body.errorMessages).toContain(`Can not amend id from ${created.body.id} to ${newId}`);
});

test('PUT /todos/{id} (404) does not create a todo with a chosen id', { tag: '@put' }, async ({ api }) => {
    const id = 999999;
    const payload = new TodoBuilder().onlyTitle().build();

    const { status, body } = await api.todos.replace(id, payload);

    expect(status).toBe(404);
    expect(body?.todos).toBeUndefined();
    const current = await api.todos.get(id);
    expect(current.status).toBe(404);
});