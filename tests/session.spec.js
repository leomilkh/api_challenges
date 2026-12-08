import { test, expect } from '../src/fixtures/index.js';

test('POST /challenger (201) creates a new session with its own token', { tag: '@post' }, async ({ api }) => {
    const session = await api.challenger.create();

    expect(session.status).toBe(201);
    expect(session.headers['x-challenger']).toBeTruthy();
    expect(session.headers['x-challenger']).not.toBe(api.token);
});

test('GET /challenges (200) returns all challenges with their progress', { tag: '@get' }, async ({ api }) => {
    const { status, body } = await api.challenges.list();

    expect(status).toBe(200);
    expect(body.challenges).toHaveLength(99);
    for (const challenge of body.challenges) {
        expect(challenge).toMatchObject({
            name: expect.any(String),
            description: expect.any(String),
            status: expect.any(Boolean),
        });
    }
    expect(body.challenges.filter((challenge) => challenge.status).length).toBeGreaterThan(0);
});