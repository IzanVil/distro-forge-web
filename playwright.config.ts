import { defineConfig, devices } from '@playwright/test';

const PORT = 4321;

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  reporter: 'list',
  use: {
    ...devices['Desktop Chrome'],
    baseURL: `http://localhost:${PORT}`,
  },
  webServer: {
    command: `pnpm preview`,
    url: `http://localhost:${PORT}/distro-forge-web/`,
    reuseExistingServer: false,
    env: { AI_AGENT: '', CLAUDECODE: '', CLAUDE_CODE: '' },
    timeout: 60_000,
  },
});
