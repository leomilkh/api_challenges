import { test } from '@playwright/test';
import { BaseController } from './base.controller.js';

const MAX_CREATE_ATTEMPTS = 30;

// A created todo comes back as JSON (object) or as XML (string)
const extractId = (body) => (typeof body === 'string' ? Number(body.match(/<id>(\d+)<\/id>/)?.[1]) : body?.id);

export class TodosController extends BaseController {
    constructor(request, token) {
        super(request, token);
        this.createdIds = [];
    }

    async list({ query = '', headers } = {}) {
        return this.send('GET', `todos${query}`, { headers, step: `GET /todos${query}` });
    }

    // The API returns only 10 todos by default, 20 is the maximum page size and the maximum number of todos
    async listAll() {
        return this.list({ query: '?_limit=20' });
    }

    async listSingularPath() {
        return this.send('GET', 'todo');
    }

    async get(id) {
        return this.send('GET', `todos/${id}`);
    }

    async head() {
        return this.send('HEAD', 'todos');
    }

    async options() {
        return this.send('OPTIONS', 'todos');
    }

    async create(body, { headers } = {}) {
        const result = await this.send('POST', 'todos', { body, headers });
        if (result.status === 201) {
            this.createdIds.push(extractId(result.body));
        }
        return result;
    }

    async amend(id, body) {
        return this.send('POST', `todos/${id}`, { body });
    }

    async replace(id, body) {
        return this.send('PUT', `todos/${id}`, { body });
    }

    async patch(id, body, contentType = 'application/json') {
        return this.send('PATCH', `todos/${id}`, { body, headers: { 'content-type': contentType } });
    }

    async remove(id) {
        return this.send('DELETE', `todos/${id}`);
    }

    async removeAll() {
        return test.step('Delete all todos one by one', async () => {
            const list = await this.listAll();
            const results = [];
            for (const todo of list.body.todos) {
                results.push(await this.remove(todo.id));
            }
            return results;
        });
    }

    async createUntilLimit(buildTodo) {
        return test.step('Create todos until the limit is reached', async () => {
            let result;
            for (let attempt = 0; attempt < MAX_CREATE_ATTEMPTS; attempt += 1) {
                result = await this.create(buildTodo());
                if (result.status !== 201) {
                    return result;
                }
            }
            return result;
        });
    }

    // Cleanup after a test: the session is shared, so the list must not fill up to the limit
    async deleteCreated() {
        await test.step('Delete todos created by the test', async () => {
            for (const id of this.createdIds) {
                await this.remove(id);
            }
            this.createdIds = [];
        });
    }
}