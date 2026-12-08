import { request } from '@playwright/test';

const PROGRESS_URL = 'https://apichallenges.com/gui/challenges';

// Runs once in the main process before any worker starts, so the whole run
// (including workers restarted after a failed test) uses the same session
export default async function globalSetup(config) {
    const context = await request.newContext({ baseURL: config.projects[0].use.baseURL });
    const response = await context.post('challenger');
    const status = response.status();
    const token = response.headers()['x-challenger'];
    await context.dispose();

    if (status !== 201 || !token) {
        throw new Error(`Could not create an API Challenges session, status: ${status}`);
    }

    process.env.CHALLENGER_TOKEN = token;
    console.log(`API Challenges progress: ${PROGRESS_URL}/${token}`);
}