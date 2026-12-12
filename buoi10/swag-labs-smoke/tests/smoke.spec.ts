import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

const smokeUser = process.env.SMOKE_USER || 'standard_user';
const password = 'secret_sauce';

test('1. standard account signs in', async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.loginAs(smokeUser, password);
  await new InventoryPage(page).expectLoaded();
  await expect(page.getByTestId('inventory-item')).toHaveCount(6);
});

test('2. locked account is rejected', async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.loginAs('locked_out_user', password);
  await expect(page.getByTestId('error')).toContainText('locked out');
});

test('3. wrong password is rejected', async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.loginAs('standard_user', 'wrong_password');
  await expect(page.getByTestId('error')).toContainText('do not match');
});

test('4. price sort is ascending', async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.loginAs(smokeUser, password);
  await new InventoryPage(page).sortLowToHigh();
});

test('5. adding two products sets cart count to two', async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.loginAs(smokeUser, password);
  const inventory = new InventoryPage(page);
  await inventory.add('sauce-labs-backpack');
  await inventory.add('sauce-labs-bike-light');
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('2');
});

test('6. removing a product removes it from cart', async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.loginAs(smokeUser, password);
  const inventory = new InventoryPage(page);
  await inventory.add('sauce-labs-backpack');
  await inventory.add('sauce-labs-bike-light');
  await inventory.openCart();
  const cart = new CartPage(page);
  await cart.remove('Sauce Labs Backpack');
  await cart.expectItemAbsent('Sauce Labs Backpack');
  await cart.expectItemCount(1);
});

test('7. checkout requires Postal Code', async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.loginAs(smokeUser, password);
  const inventory = new InventoryPage(page);
  await inventory.add('sauce-labs-backpack');
  await inventory.openCart();
  await new CartPage(page).checkout();
  const checkout = new CheckoutPage(page);
  await checkout.enterCustomer('Long', 'Nguyen', '');
  await checkout.continue();
  await expect(page.getByTestId('error')).toContainText('Postal Code is required');
});

test('8. full purchase totals are correct', async ({ page }, testInfo) => {
  const login = new LoginPage(page);
  await login.open();
  await login.loginAs(smokeUser, password);
  const inventory = new InventoryPage(page);
  await inventory.add('sauce-labs-backpack');
  await inventory.add('sauce-labs-bike-light');
  await inventory.openCart();
  await new CartPage(page).checkout();
  const checkout = new CheckoutPage(page);
  await checkout.enterCustomer('Long', 'Nguyen', '700000');
  await checkout.continue();
  await checkout.expectTotal('$39.98', '$3.20', '$43.18');
  await checkout.finish();
  const screenshot = testInfo.outputPath('purchase-complete.png');
  await page.screenshot({ path: screenshot, fullPage: true });
  await testInfo.attach('purchase-complete', { path: screenshot, contentType: 'image/png' });
});
