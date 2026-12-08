import { test, expect } from '../src/fixtures/index.js';

test('HEAD /todos (200) returns the headers of the list without a body', { tag: '@head' }, async ({ api }) => {
    const { status, headers, body } = await api.todos.head();

    expect(status).toBe(200);
    expect(headers['content-type']).toContain('json');
    expect(body).toBeUndefined();
});

test('OPTIONS /todos (200) lists the allowed verbs', { tag: '@options' }, async ({ api }) => {
    const { status, headers } = await api.todos.options();

    expect(status).toBe(200);
    const allowed = headers.allow.split(',').map((verb) => verb.trim());
    expect(allowed).toEqual(expect.arrayContaining(['GET', 'HEAD', 'POST', 'OPTIONS']));
});