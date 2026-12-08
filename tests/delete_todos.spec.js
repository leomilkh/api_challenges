import { test, expect } from '../src/fixtures/index.js';
import { TodoBuilder } from '../src/builders/index.js';

test('DELETE /todos/{id} (204) deletes the todo', { tag: '@delete' }, async ({ api }) => {
    const created = await api.todos.create(new TodoBuilder().build());

    const deleted = await api.todos.remove(created.body.id);

    expect(deleted.status).toBe(204);
    expect(deleted.body).toBeUndefined();
    const current = await api.todos.get(created.body.id);
    expect(current.status).toBe(404);
});

test('DELETE /todos/{id} (204) keeps the other todos', { tag: '@delete' }, async ({ api }) => {
    const first = await api.todos.create(new TodoBuilder().build());
    const second = await api.todos.create(new TodoBuilder().build());

    const deleted = await api.todos.remove(first.body.id);

    expect(deleted.status).toBe(204);
    const list = await api.todos.listAll();
    const ids = list.body.todos.map((todo) => todo.id);
    expect(ids).not.toContain(first.body.id);
    expect(ids).toContain(second.body.id);
});

test('DELETE /todos/{id} (204) deletes all todos one by one', { tag: '@delete' }, async ({ api }) => {
    await api.todos.create(new TodoBuilder().build());

    const results = await api.todos.removeAll();

    expect(results.length).toBeGreaterThan(0);
    for (const result of results) {
        expect(result.status).toBe(204);
    }
    const list = await api.todos.listAll();
    expect(list.body.todos).toEqual([]);
});

test('DELETE /heartbeat (405) is not allowed', { tag: '@delete' }, async ({ api }) => {
    const { status, body } = await api.heartbeat.delete();

    expect(status).toBe(405);
    expect(body?.todos).toBeUndefined();
});