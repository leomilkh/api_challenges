import { BaseController } from './base.controller.js';

export class SecretController extends BaseController {
    async getNote({ headers } = {}) {
        return this.send('GET', 'secret/note', { headers });
    }

    async postNote(body, { headers } = {}) {
        return this.send('POST', 'secret/note', { body, headers });
    }
}