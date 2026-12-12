import { expect, type Page } from '@playwright/test';

export class CheckoutPage {
  constructor(private readonly page: Page) {}

  async enterCustomer(firstName: string, lastName: string, postalCode: string) {
    const first = this.page.getByTestId('firstName');
    await first.fill(firstName);
    await expect(first).toHaveValue(firstName);

    const last = this.page.getByTestId('lastName');
    await last.fill(lastName);
    await expect(last).toHaveValue(lastName);

    const postal = this.page.getByTestId('postalCode');
    if (postalCode) {
      await postal.fill(postalCode);
      await expect(postal).toHaveValue(postalCode);
    } else {
      await expect(postal).toHaveValue('');
    }
  }

  async continue() {
    await this.page.getByTestId('continue').click();
  }

  async expectTotal(itemTotal: string, tax: string, total: string) {
    await expect(this.page.getByTestId('subtotal-label')).toHaveText(`Item total: ${itemTotal}`);
    await expect(this.page.getByTestId('tax-label')).toHaveText(`Tax: ${tax}`);
    await expect(this.page.getByTestId('total-label')).toHaveText(`Total: ${total}`);
  }

  async finish() {
    await this.page.getByTestId('finish').click();
    await expect(this.page.getByTestId('complete-header')).toHaveText('Thank you for your order!');
  }
}
