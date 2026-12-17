import {test,expect} from '@playwright/test';
test('language persists and catalog supports Arabic search',async({page})=>{
 await page.goto('/#shop');
 await page.evaluate(()=>localStorage.clear());await page.reload();
 await page.getByRole('combobox',{name:'Language',exact:true}).selectOption('ar');
 await expect(page.locator('html')).toHaveAttribute('dir','rtl');
 await expect(page.locator('.tile h3').first()).toContainText('هودي أساسي');
 await page.locator('#catalog input').fill('هودي');
 await expect(page.locator('#catalog .tile')).toHaveCount(1);
 await page.reload();await expect(page.locator('html')).toHaveAttribute('lang','ar');
 await page.getByRole('combobox',{name:'اللغة',exact:true}).selectOption('en');
 await expect(page.locator('html')).toHaveAttribute('dir','ltr');
 await expect(page.locator('.tile h3').first()).toContainText('Essential Hoodie');
});
test('migrates legacy bag and keeps quantities after reload',async({page})=>{
 await page.goto('/#shop');await page.evaluate(()=>{localStorage.clear();localStorage.setItem('gov11bag',JSON.stringify([{i:0,s:'M',qty:2}]));});await page.reload();
 await expect(page.locator('[data-cart-target] span')).toHaveText('2');
 await page.locator('.tile .fold12').first().click();await page.locator('.tile .buy').first().click();
 await expect(page.locator('[data-cart-target] span')).toHaveText('3');
 await page.reload();await expect(page.locator('[data-cart-target] span')).toHaveText('3');
});

test('cart animation creates and removes the flying image',async({page})=>{await page.goto('/#shop');await page.locator('.tile .fold12').first().click();await page.locator('.tile .buy').first().click();await expect(page.locator('[data-fly-to-cart]')).toHaveCount(1);await expect(page.locator('[data-fly-to-cart]')).toHaveCount(0);});
test('reduced motion skips flight without skipping cart action',async({page})=>{await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/#shop');await page.locator('.tile .fold12').first().click();await page.locator('.tile .buy').first().click();await expect(page.locator('[data-fly-to-cart]')).toHaveCount(0);await expect(page.locator('[data-cart-target] span')).toHaveText('1');});
