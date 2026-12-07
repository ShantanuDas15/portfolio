import { defineConfig, devices } from '@playwright/test';

// Not the dev server's port (4321), so tests always run against the built site
const port = 4399;
const url = `http://localhost:${port}`;

export default defineConfig({
  testDir: './tests',
  use: { baseURL: url },
  projects: [
    {
      name: 'desktop',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } },
    },
    { name: 'mobile', use: { ...devices['Pixel 7'], viewport: { width: 390, height: 844 } } },
  ],
  webServer: {
    command: `npm run preview -- --port ${port}`,
    url,
    reuseExistingServer: false,
  },
});
