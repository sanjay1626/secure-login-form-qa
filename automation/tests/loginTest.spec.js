import {test, expect} from '@playwright/test';

test.describe('Login Tests', () => {
  test.beforeEach(async ({page}) => {
    await page.goto('http://the-internet.herokuapp.com/login');
  });

  test('should display login form', async ({page}) => {
    const loginForm = await page.locator('html');
    await expect(loginForm).toBeVisible();
  });

  test('should log in with valid credentials', async ({page}) => {
    await page.getByRole('textbox', { name: 'Username' }).fill('tomsmith');
    await page.getByRole('textbox', { name: 'Password' }).fill('SuperSecretPassword!');
    await page.getByRole('button', { name: ' Login' }).click();

    const successMessage = await page.getByText('You logged into a secure area')
    await expect(successMessage).toContainText('You logged into a secure area');
  });

  test('should show error with invalid Username credentials', async ({page}) => {
    await page.getByRole('textbox', { name: 'Username' }).fill('tomsmith1');
    await page.getByRole('textbox', { name: 'Password' }).fill('SuperSecretPassword!');
    await page.getByRole('button', { name: ' Login' }).click();


    const errorMessage = await page.getByText('Your username is invalid! ×');
    await expect(errorMessage).toContainText('Your username is invalid!');
  });

  test('should show error with invalid Password credentials', async ({page}) => {
    await page.getByRole('textbox', { name: 'Username' }).fill('tomsmith');
    await page.getByRole('textbox', { name: 'Password' }).fill('SuperSecretPassword');
    await page.getByRole('button', { name: ' Login' }).click();


    const errorMessage = await page.getByText('Your password is invalid! ×');
    await expect(errorMessage).toContainText('Your password is invalid!');
  });

  test('should show error with empty credentials', async ({page}) => {
    await page.getByRole('button', { name: ' Login' }).click();

    const errorMessage = await page.getByText('Your username is invalid! ×');
    await expect(errorMessage).toContainText('Your username is invalid!');
  });

  test('should log out successfully', async ({page}) => {
    await page.getByRole('textbox', { name: 'Username' }).fill('tomsmith');
    await page.getByRole('textbox', { name: 'Password' }).fill('SuperSecretPassword!');
    await page.getByRole('button', { name: ' Login' }).click();

    const logoutButton = await page.getByRole('link', { name: 'Logout' });
    await expect(logoutButton).toBeVisible();
    await logoutButton.click();

    const loginPage = await page.getByText('Login Page');
    await expect(loginPage).toBeVisible();
  });

  test('should not log in when case sensitive credentials are used', async ({page}) => {
    await page.getByRole('textbox', { name: 'Username' }).fill('TomSmith');
    await page.getByRole('textbox', { name: 'Password' }).fill('SuperSecretPassword!');
    await page.getByRole('button', { name: ' Login' }).click();

    const errorMessage = await page.getByText('Your username is invalid! ×');
    await expect(errorMessage).toContainText('Your username is invalid!');
  });
});