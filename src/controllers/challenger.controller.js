import { BaseController } from './base.controller.js';

export class ChallengerController extends BaseController {
    async create() {
        return this.send('POST', 'challenger', { anonymous: true });
    }
}