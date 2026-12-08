import { test, expect } from '../src/fixtures/index.js';
import { TodoBuilder } from '../src/builders/index.js';

test('GET /todos (200) returns XML for Accept application/xml', { tag: '@get' }, async ({ api }) => {
    const todo = new TodoBuilder().build();
    await api.todos.create(todo);

    const { status, headers, body } = await api.todos.list({ query: '?_limit=20', headers: { accept: 'application/xml' } });

    expect(status).toBe(200);
    expect(headers['content-type']).toContain('xml');
    expect(body).toContain('<todos>');
    expect(body).toContain(`<title>${todo.title}</title>`);
});

test('GET /todos (200) returns JSON for Accept application/json', { tag: '@get' }, async ({ api }) => {
    const { status, headers, body } = await api.todos.list({ headers: { accept: 'application/json' } });

    expect(status).toBe(200);
    expect(headers['content-type']).toContain('application/json');
    expect(Array.isArray(body.todos)).toBe(true);
});

test('GET /todos (200) returns JSON by default for Accept */*', { tag: '@get' }, async ({ api }) => {
    const { status, headers, body } = await api.todos.list({ headers: { accept: '*/*' } });

    expect(status).toBe(200);
    expect(headers['content-type']).toContain('json');
    expect(Array.isArray(body.todos)).toBe(true);
});

test('GET /todos (406) rejects an unsupported Accept type', { tag: '@get' }, async ({ api }) => {
    const { status, body } = await api.todos.list({ headers: { accept: 'application/gzip' } });

    expect(status).toBe(406);
    expect(body?.todos).toBeUndefined();
});