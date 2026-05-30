import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // const username = page.locator('#username');
  // const email = page.getByPlaceholder('Enter your email');
  // const btn = page.locator('#submit-order')
  //
  // await username.fill('1234')
  // await email.fill('wefwefwefe@mail.rifwef')
  // await expect(btn).toBeEnabled();

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  const link = page.getByRole('link', { name: 'Get started' });
  await link.click();

  // Expects page to have a heading with the name of Installation.
  const heading = page.getByRole('heading', { name: 'Installation' });
  await expect(heading).toBeVisible();
});

test('get GitHub link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  const link = page.getByRole('link', { name: 'GitHub repository' });
  await expect(link).toBeVisible();
});

test('get Discord link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  const link = page.getByRole('link', { name: 'Discord server' });
  await expect(link).toBeVisible();
});

test('get theme toggle', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  const toggle = page.getByLabel(/Switch between dark and light mode/);
  await expect(toggle).toBeVisible();
});
