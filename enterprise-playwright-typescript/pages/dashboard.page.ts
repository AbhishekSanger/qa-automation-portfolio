import type { Page } from '@playwright/test';

export class DashboardPage {
  constructor(private page: Page) {}

  async open() {
    await this.page.goto('https://example.test/dashboard');
  }

  async heading() {
    return this.page.locator('h1');
  }
}
