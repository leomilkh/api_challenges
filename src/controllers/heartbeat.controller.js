import { BaseController } from './base.controller.js';

export class HeartbeatController extends BaseController {
    async get() {
        return this.send('GET', 'heartbeat');
    }

    async delete() {
        return this.send('DELETE', 'heartbeat');
    }

    async patch() {
        return this.send('PATCH', 'heartbeat');
    }
}