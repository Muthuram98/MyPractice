// @ts-check
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: "html",
  use: {
    trace: "on-first-retry",
    timeout: 30000,
  },

  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        headless: false,
        viewport: null, // Fullscreen
        deviceScaleFactor: undefined, // ❌ Remove conflict
        isMobile: undefined, // ❌ Remove conflict
        hasTouch: undefined, // ❌ Remove conflict
        launchOptions: {
          args: ["--start-maximized"], // Maximized browser window
        },
      },
    },
  ],
});
