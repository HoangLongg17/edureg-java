import { expect, type Page } from '@playwright/test';

export class InventoryPage {
  constructor(private readonly page: Page) {}

  async expectLoaded() {
    await expect(this.page.getByTestId('title')).toHaveText('Products');
  }

  async add(product: 'sauce-labs-backpack' | 'sauce-labs-bike-light') {
    await this.page.getByTestId(`add-to-cart-${product}`).click();
  }

  async openCart() {
    await this.page.getByTestId('shopping-cart-link').click();
  }

  async sortLowToHigh() {
    await this.page.getByTestId('product-sort-container').selectOption('lohi');
    const prices = await this.page.getByTestId('inventory-item-price').allTextContents();
    const values = prices.map(text => Number(text.replace('$', '')));
    expect(values).toEqual([...values].sort((a, b) => a - b));
  }
}
