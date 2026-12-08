import { test, expect } from '../src/fixtures/index.js';
import { NoteBuilder } from '../src/builders/index.js';

test('GET /heartbeat (204) responds without a body', { tag: '@get' }, async ({ api }) => {
    const { status, body } = await api.heartbeat.get();

    expect(status).toBe(204);
    expect(body).toBeUndefined();
});

test('GET /secret/note (401) is not available without X-AUTH-TOKEN', { tag: '@get' }, async ({ api }) => {
    const { status, body } = await api.secret.getNote();

    expect(status).toBe(401);
    expect(body?.note).toBeUndefined();
});

test('POST /secret/note (401) does not save a note without X-AUTH-TOKEN', { tag: '@post' }, async ({ api }) => {
    const { status, body } = await api.secret.postNote(new NoteBuilder().build());

    expect(status).toBe(401);
    expect(body?.note).toBeUndefined();
});