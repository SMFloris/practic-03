const { chromium } = require('playwright');

async function ScreenShot(page, shortName) {
  let path = './screenshots/' + shortName + '.png';
  await page.screenshot({ path: path, fullPage: true });
  console.log("Screenshotted page: " + path);
}

async function checkElement(locator, description) {
  await locator.waitFor({ state: 'visible', timeout: 10000 });
  console.log(`Check passed: ${description} is visible`);
}

(async () => {
  const browser = await chromium.connect("ws://localhost:3000");
  const page = await browser.newPage();
  
  await page.goto('https://petstore.octoperf.com');
  await checkElement(page.getByRole('heading', { name: 'Welcome to JPetStore 6' }), 'Welcome heading');
  console.log('Navigated to home page');
  await ScreenShot(page, 'home');
  
  await page.getByRole('link', { name: 'Enter the Store' }).click();
  await checkElement(page.getByText('Saltwater, Freshwater'), 'Fish description');
  console.log('Entered the store');
  await ScreenShot(page, 'catalog');
  
  await page.locator('a:nth-child(4)').click();
  await checkElement(page.getByText('Dalmation'), 'Dalmation product');
  console.log('Selected Dogs category');
  await ScreenShot(page, 'dogs');
  
  await page.getByRole('link', { name: 'K9-DL-' }).click();
  await checkElement(page.getByText('Spotless Male Puppy Dalmation'), 'Male dalmatian item');
  console.log('Selected Dalmation product');
  await ScreenShot(page, 'dalmation');
  
  await page.getByRole('link', { name: 'Add to Cart' }).first().click();
  await checkElement(page.getByText('Spotless Male Puppy Dalmation'), 'Item in cart');
  await checkElement(page.getByText('$18.50').first(), 'Price in cart');
  console.log('Added male dalmatian to cart');
  await ScreenShot(page, 'cart');
  
  await browser.close();
})();