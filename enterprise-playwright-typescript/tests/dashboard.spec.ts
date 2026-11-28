import { test, expect } from '../fixtures/base.fixture';

test('dashboard is accessible', async ({ dashboard }) => {
  await dashboard.open();
  await expect(dashboard.heading()).toBeVisible();
});
