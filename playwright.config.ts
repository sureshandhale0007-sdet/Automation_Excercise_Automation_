import { defineConfig, devices } from "@playwright/test";
import { env } from './src/config/env';

export default defineConfig({
    testDir: './tests',
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    workers: process.env.CI ? 4 : undefined,
    timeout: 60_000,
    expect: { timeout: 10_000 },

    reporter: [
        ['list'],
        ['html', { open: 'never', outputFolder: 'playwright-report' }],
        ['allure-playwright', { resultsDir: 'allure-results'}],
        // ['./reporters/ai-failure-reporter.ts', { outputDir: 'ai-analysis'}],
    ],

    use: {
        baseURL: env.baseURL,
        actionTimeout: 25_000,
        navigationTimeout: 30_000,
        trace: 'retain-on-failure',
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
    },

    projects: [
        {name: 'setup', testMatch: /auth\.setup\.ts/ },

        {
            name: 'api',
            testMatch: /tests\/api\/.*\.spec.ts/,
            use: {},
        },

        {

        name: 'chromium',
        testIgnore: /test\/api\/.*/,
        use: {...devices['Desktop Chrome'] },
        },

        {
         name: 'firefox',
        testIgnore: /test\/api\/.*/,
        use: {...devices['Desktop Firefox'] },
        },

        {
         name: 'webkit',
        testIgnore: /test\/api\/.*/,
        use: {...devices['Desktop Safari'] },
        },

        {
            name: 'authenticated',
            testMatch: /.*\.auth\.setup\.ts/,
            dependencies: ['setup'],
            use: {...devices['Desktop Chrome'], storageState: '.auth/user.json'},
        },

        {

        name: 'Mobile Chrome',
        testIgnore: /tests\/api\/.*/,
        grep: /@responsive/,
        use: {...devices ['iPhone 17 Pro Max']},
        },
    ],



});