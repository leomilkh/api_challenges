import { test, expect } from '../src/fixtures/index.js';
import { TodoBuilder } from '../src/builders/index.js';

test('GET /todos (200) returns todos with id, title, doneStatus and description', { tag: '@get' }, async ({ api }) => {
    const newTodo = new TodoBuilder().build();
    const created = await api.todos.create(newTodo);

    const { status, body } = await api.todos.listAll();

    expect(status).toBe(200);
    expect(body.todos).toContainEqual(expect.objectContaining({ id: created.body.id, ...newTodo }));
    for (const todo of body.todos) {
        expect(todo).toMatchObject({
            id: expect.any(Number),
            title: expect.any(String),
            doneStatus: expect.any(Boolean),
            description: expect.any(String),
        });
    }
});

test('GET /todo (404) is not found because the endpoint is not plural', { tag: '@get' }, async ({ api }) => {
    const { status, body } = await api.todos.listSingularPath();

    expect(status).toBe(404);
    expect(body?.todos).toBeUndefined();
});

test('GET /todos/{id} (200) returns the todo that was created', { tag: '@get' }, async ({ api }) => {
    const todo = new TodoBuilder().build();
    const created = await api.todos.create(todo);
    expect(created.status).toBe(201);

    const { status, body } = await api.todos.get(created.body.id);

    expect(status).toBe(200);
    expect(body.todos).toHaveLength(1);
    expect(body.todos[0]).toMatchObject({ id: created.body.id, ...todo });
});

test('GET /todos/{id} (404) explains that the todo does not exist', { tag: '@get' }, async ({ api }) => {
    const id = 999999;

    const { status, body } = await api.todos.get(id);

    expect(status).toBe(404);
    expect(body.errorMessages).toContain(`Could not find an instance with todos/${id}`);
});

test('GET /todos?doneStatus=true (200) returns only completed todos', { tag: '@get' }, async ({ api }) => {
    const done = await api.todos.create(new TodoBuilder().withDoneStatus(true).build());
    const notDone = await api.todos.create(new TodoBuilder().withDoneStatus(false).build());

    const { status, body } = await api.todos.list({ query: '?doneStatus=true&_limit=20' });

    expect(status).toBe(200);
    for (const todo of body.todos) {
        expect(todo.doneStatus).toBe(true);
    }
    const ids = body.todos.map((todo) => todo.id);
    expect(ids).toContain(done.body.id);
    expect(ids).not.toContain(notDone.body.id);
});

test('GET /todos?id>{id} (200) returns only todos with a greater id', { tag: '@get' }, async ({ api }) => {
    const first = await api.todos.create(new TodoBuilder().build());
    const second = await api.todos.create(new TodoBuilder().build());

    const { status, body } = await api.todos.list({ query: `?id>${first.body.id}&_limit=20` });

    expect(status).toBe(200);
    for (const todo of body.todos) {
        expect(todo.id).toBeGreaterThan(first.body.id);
    }
    expect(body.todos.map((todo) => todo.id)).toContain(second.body.id);
});

test('GET /todos?_sortBy=-id (200) returns todos sorted by id descending', { tag: '@get' }, async ({ api }) => {
    const first = await api.todos.create(new TodoBuilder().build());
    const second = await api.todos.create(new TodoBuilder().build());

    const { status, body } = await api.todos.list({ query: '?_sortBy=-id&_limit=20' });

    expect(status).toBe(200);
    const ids = body.todos.map((todo) => todo.id);
    expect(ids).toEqual(expect.arrayContaining([first.body.id, second.body.id]));
    expect(ids).toEqual([...ids].sort((a, b) => b - a));
});

test('GET /todos?_limit (400) rejects a limit above 20 and accepts 20', { tag: '@get' }, async ({ api }) => {
    const allowed = await api.todos.list({ query: '?_limit=20' });
    expect(allowed.status).toBe(200);
    expect(allowed.body.todos.length).toBeLessThanOrEqual(20);

    const rejected = await api.todos.list({ query: '?_limit=21' });
    expect(rejected.status).toBe(400);
    expect(rejected.body?.todos).toBeUndefined();
});