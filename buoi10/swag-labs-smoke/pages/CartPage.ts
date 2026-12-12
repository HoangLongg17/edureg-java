import { expect, type Page } from '@playwright/test';

export class CartPage {
  constructor(private readonly page: Page) {}

  async remove(productName: string) {
    const item = this.page.locator('[data-test="inventory-item"]')
      .filter({ hasText: productName });
    await item.getByRole('button', { name: 'Remove' }).click();
  }

  async expectItemAbsent(productName: string) {
    await expect(this.page.getByTestId('inventory-item-name').filter({ hasText: productName })).toHaveCount(0);
  }

  async expectItemCount(count: number) {
    await expect(this.page.getByTestId('inventory-item')).toHaveCount(count);
  }

  async checkout() {
    await this.page.getByTestId('checkout').click();
  }
}
