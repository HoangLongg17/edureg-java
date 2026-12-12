import { expect, type Page } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  async open() {
    await this.page.goto('/');
    await expect(this.page.getByTestId('login-button')).toBeVisible();
  }

  async loginAs(username: string, password = 'secret_sauce') {
    await this.page.getByTestId('username').fill(username);
    await this.page.getByTestId('password').fill(password);
    await this.page.getByTestId('login-button').click();
  }

  async errorMessage() {
    return this.page.getByTestId('error').innerText();
  }
}
