import { test, expect } from '../src/fixtures/index.js';
import { TodoBuilder } from '../src/builders/index.js';

test('PATCH /todos/{id} (200) updates only the sent fields', { tag: '@patch' }, async ({ api }) => {
    const todo = new TodoBuilder().build();
    const created = await api.todos.create(todo);
    const changes = new TodoBuilder().onlyTitle().build();

    const { status, body } = await api.todos.patch(created.body.id, changes);

    expect(status).toBe(200);
    expect(body).toMatchObject({
        id: created.body.id,
        title: changes.title,
        doneStatus: todo.doneStatus,
        description: todo.description,
    });
});

test('PATCH /todos/{id} (200) applies a JSON merge patch', { tag: '@patch' }, async ({ api }) => {
    const todo = new TodoBuilder().build();
    const created = await api.todos.create(todo);
    const changes = { description: new TodoBuilder().build().description };

    const { status, body } = await api.todos.patch(created.body.id, changes, 'application/merge-patch+json');

    expect(status).toBe(200);
    expect(body).toMatchObject({ id: created.body.id, title: todo.title, description: changes.description });
});

test('PATCH /todos/{id} (200) applies a JSON patch operation', { tag: '@patch' }, async ({ api }) => {
    const todo = new TodoBuilder().build();
    const created = await api.todos.create(todo);
    const newTitle = new TodoBuilder().build().title;
    const operations = [{ op: 'replace', path: '/title', value: newTitle }];

    const { status, body } = await api.todos.patch(created.body.id, operations, 'application/json-patch+json');

    expect(status).toBe(200);
    expect(body).toMatchObject({ id: created.body.id, title: newTitle, description: todo.description });
});

test('PATCH /heartbeat (500) responds with a server error', { tag: '@patch' }, async ({ api }) => {
    const { status, body } = await api.heartbeat.patch();

    expect(status).toBe(500);
    expect(body?.todos).toBeUndefined();
});