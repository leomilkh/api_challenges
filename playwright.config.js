import { defineConfig } from '@playwright/test';

export default defineConfig({
    testDir: './tests',
    globalSetup: './src/global-setup.js',
    // One shared API Challenges session for the whole run, so the tests run one by one
    fullyParallel: false,
    workers: 1,
    forbidOnly: !!process.env.CI,
    retries: 0,
    reporter: [['list'], ['html', { open: 'never' }]],
    use: {
        baseURL: process.env.API_BASE_URL || 'https://apichallenges.com/api/',
    },
});