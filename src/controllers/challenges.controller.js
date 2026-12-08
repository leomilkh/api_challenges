import { BaseController } from './base.controller.js';

export class ChallengesController extends BaseController {
    async list() {
        return this.send('GET', 'challenges');
    }
}