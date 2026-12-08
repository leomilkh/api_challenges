import { ChallengerController } from './challenger.controller.js';
import { ChallengesController } from './challenges.controller.js';
import { TodosController } from './todos.controller.js';
import { HeartbeatController } from './heartbeat.controller.js';
import { SecretController } from './secret.controller.js';

export class Api {
    constructor(request, token) {
        this.token = token;
        this.challenger = new ChallengerController(request, token);
        this.challenges = new ChallengesController(request, token);
        this.todos = new TodosController(request, token);
        this.heartbeat = new HeartbeatController(request, token);
        this.secret = new SecretController(request, token);
    }
}