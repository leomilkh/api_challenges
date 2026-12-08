import { test as base, expect } from '@playwright/test';
import { Api } from '../controllers/index.js';

export const test = base.extend({
    // The session (X-CHALLENGER) is created once in the global setup, src/global-setup.js.
    // After every test the todos created by it are deleted, because the session is shared
    api: async ({ playwright, baseURL }, use) => {
        const token = process.env.CHALLENGER_TOKEN;
        if (!token) {
            throw new Error('CHALLENGER_TOKEN is not set: the global setup did not create a session');
        }

        const context = await playwright.request.newContext({ baseURL });
        const api = new Api(context, token);
        await use(api);
        await api.todos.deleteCreated();
        await context.dispose();
    },
});

export { expect };