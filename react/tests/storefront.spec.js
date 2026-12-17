import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/#home');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await expect(page.getByRole('heading', { name: /Style.*in.*motion/i })).toBeVisible();
});

test('shows original branding and images without browser errors', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/#home');
  await expect(page.locator('#studio')).toBeVisible();
  await expect(page.locator('#catalog .tile')).toHaveCount(7);
  const loaded = await page.locator('#catalog img').first().evaluate(img => img.complete && img.naturalWidth > 0);
  expect(loaded).toBe(true);
  expect(errors).toEqual([]);
});

test('switches looks and adds the complete outfit to the bag', async ({ page }) => {
  const studio = page.locator('#studio');
  await studio.locator('.look-buttons button').nth(1).click();
  await expect(studio.locator('#outfit h3')).toHaveText('Off Duty');
  await studio.locator('#outfit button.primary').click();
  await page.goto('/#cart');
  await expect(page.locator('.gov-cart-item')).toHaveCount(2);
});

test('searches, filters and sorts products', async ({ page }) => {
  await page.goto('/#shop');
  await expect(page.locator('#catalog .tile')).toHaveCount(7);
  await page.locator('.catalogbar button').filter({ hasText: 'Trousers' }).click();
  await expect(page.locator('#catalog .tile')).toHaveCount(3);
  await page.locator('.catalogbar button').filter({ hasText: 'All' }).click();
  await page.locator('#catalog input[aria-label="Search products"]').fill('hoodie');
  await expect(page.locator('#catalog .tile')).toHaveCount(1);
  await expect(page.locator('#catalog .tile h3')).toContainText('Essential Hoodie');
  await page.locator('#catalog input[aria-label="Search products"]').clear();
  await page.locator('#catalog select[aria-label="Sort products"]').selectOption('high');
  await expect(page.locator('#catalog .tile h3').first()).toContainText('Forest Overshirt');
});

test('persists wishlist and bag across reloads', async ({ page }) => {
  await page.goto('/#shop');
  await page.locator('.tile .heart').first().click();
  await page.locator('.tile .fold12').first().click();
  await page.locator('.tile .buy').first().click();
  await page.reload();
  await page.goto('/#wishlist');
  await expect(page.locator('.gov-list-page > .rack .tile')).toHaveCount(1);
  await page.goto('/#cart');
  await expect(page.locator('.gov-cart-item')).toHaveCount(1);
});

test('completes a simulated order and clears the bag', async ({ page }) => {
  await page.goto('/#shop');
  await page.locator('.tile .fold12').first().click();
  await page.locator('.tile .buy').first().click();
  await page.goto('/#checkout');
  await page.getByRole('textbox', { name: 'Full name' }).fill('Demo Customer');
  await page.getByRole('textbox', { name: 'Phone number' }).fill('01000000000');
  await page.getByLabel('Governorate').selectOption('Cairo');
  await page.getByRole('textbox', { name: 'City / area' }).fill('Cairo');
  await page.getByRole('textbox', { name: 'Street, building & apartment' }).fill('1 Test Street');
  await page.getByRole('button', { name: /Place demo order/i }).click();
  await expect(page).toHaveURL(/#confirmation$/);
  await expect(page.getByText(/No real purchase or payment occurred/i)).toBeVisible();
  await page.goto('/#cart');
  await expect(page.getByText(/shopping bag is empty/i)).toBeVisible();
});

test('keeps exactly the V18 offer products and demo discounts', async ({ page }) => {
  await page.goto('/#offers');
  await expect(page.locator('.editrack17 .tile')).toHaveCount(3);
  await expect(page.locator('.editrack17 .deal17')).toHaveCount(3);
  await expect(page.locator('.editrack17 .old17')).toHaveCount(3);
  await page.goto('/#new-arrivals');
  await expect(page.locator('.editrack17 .tile')).toHaveCount(4);
});

test('mobile navigation remains usable', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/#home');
  await page.locator('.menu-toggle').click();
  await expect(page.locator('#menu')).toHaveClass(/open/);
  await page.locator('#menu a[href="#shop"]').click();
  await expect(page).toHaveURL(/#shop$/);
  await expect(page.locator('#catalog')).toBeVisible();
});

test('capture current desktop and mobile reference screens', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/#home');
  await page.screenshot({ path: 'test-results/react-home.png', fullPage: true });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/#home');
  await expect(page.locator('#studio')).toBeVisible();
  await page.screenshot({ path: 'test-results/react-home-mobile.png', fullPage: true });
});
