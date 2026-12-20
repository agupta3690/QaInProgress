import { test, expect } from '@playwright/test';
test('homepage, categories, article and theme', async ({page})=>{
  await page.goto('/');
  await expect(page.getByRole('heading',{name:'Engineering Quality in the age of AI.',exact:true})).toBeVisible();
  await expect(page.locator('.site-header .wordmark')).toHaveText('qainprogress.');
  await expect(page.locator('.site-header .brand-ai')).toHaveText('ai');
  await page.getByRole('navigation').getByRole('link',{name:'Automate'}).click();
  await expect(page.getByRole('heading',{name:'Automate.'})).toBeVisible();
  await page.getByRole('link',{name:/Beyond the Page Object Model/}).click();
  await expect(page.getByRole('heading',{name:/Beyond the Page Object Model/})).toBeVisible();
  const initial=await page.locator('html').getAttribute('data-theme');
  await page.getByRole('button',{name:/Switch to .* theme/}).click();
  await expect(page.locator('html')).not.toHaveAttribute('data-theme',initial!);
  await page.reload();
  await expect(page.locator('html')).not.toHaveAttribute('data-theme',initial!);
});
test('article search and empty state',async({page})=>{
  await page.goto('/articles/');
  await page.getByRole('searchbox').fill('selenium');
  await expect(page.locator('[data-article]:visible')).toHaveCount(1);
  await page.getByRole('searchbox').fill('xyz-unmatched');
  await expect(page.getByText('No articles found.')).toBeVisible();
});
test('JSON tool comparison, validation and clear',async({page})=>{
  await page.goto('/labs/json-diff/');
  await page.getByRole('button',{name:'Compare JSON'}).click();
  await expect(page.getByRole('status')).toContainText('2 difference(s)');
  await page.getByLabel('Expected JSON').fill('{"b":1,"a":2}');
  await page.getByLabel('Actual JSON').fill('{"a":2,"b":1}');
  await page.getByRole('button',{name:'Compare JSON'}).click();
  await expect(page.getByRole('status')).toContainText('No differences');
  await page.getByLabel('Actual JSON').fill('{invalid');
  await page.getByRole('button',{name:'Compare JSON'}).click();
  await expect(page.getByRole('status')).toContainText('Actual JSON:');
  await page.getByRole('button',{name:'Clear'}).click();
  await expect(page.getByLabel('Actual JSON')).toHaveValue('');
});
test('mobile menu and no horizontal overflow',async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.goto('/');
  await page.getByRole('button',{name:'Open navigation'}).click();
  await page.getByRole('navigation').getByRole('link',{name:'Labs'}).click();
  await expect(page.getByRole('heading',{name:'Labs.'})).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
});
test('feed and sitemap',async({request})=>{
  expect((await request.get('/rss.xml')).ok()).toBeTruthy();
  expect((await request.get('/sitemap-index.xml')).ok()).toBeTruthy();
  expect((await request.get('/robots.txt')).ok()).toBeTruthy();
});
