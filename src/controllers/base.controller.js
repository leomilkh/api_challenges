import { test } from '@playwright/test';
import { toResult } from './response.js';

export class BaseController {
    constructor(request, token) {
        this.request = request;
        this.token = token;
    }

    async send(method, path, { body, headers = {}, anonymous = false, step } = {}) {
        return test.step(step ?? `${method} /${path}`, async () => {
            const session = !anonymous && this.token ? { 'x-challenger': this.token } : {};
            const options = { method, headers: { ...session, ...headers } };

            if (body !== undefined) {
                options.data = typeof body === 'string' ? body : JSON.stringify(body);
                options.headers = { 'content-type': 'application/json', ...options.headers };
            }

            return toResult(await this.request.fetch(path, options));
        });
    }
}