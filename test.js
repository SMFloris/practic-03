const { chromium } = require('playwright');

async function ScreenShot(page, shortName) {
  let path = './screenshots/' + shortName + '.png';
  await page.screenshot({ path: path, fullPage: true });
  console.log("Screenshotted page: " + path);
}

(async () => {
  const browser = await chromium.connect("ws://localhost:3000");
  const page = await browser.newPage();
  await page.goto('https://petstore.octoperf.com/');
  let title = await page.title();
  console.log("Opened page at: " + title);
  await ScreenShot(page, "01-home");

  await page.getByText("Enter the Store").click();
  await ScreenShot(page, "02-store");

  // CSS SELECTOR: #SidebarContent > a:nth-child(4) > img:nth-child(1)
  //     CSS PATH: html body div#Content div#Main div#Sidebar div#SidebarContent a img
  //        XPATH: /html/body/div[2]/div[2]/div[1]/div/a[2]/img
  let linkLists = await page.locator("css=#SidebarContent > a").all();
  let found = false;
  for (const link of linkLists) {
     const href = await link.getAttribute('href');
     console.log(href);
     if( href.indexOf("categoryId=DOGS") != -1 ) {
         found = true;
         await link.click();
         break;
     }
  }
  if(!found) {
      console.error("Dogs in sidebar content not found");
      return;
  }
  await ScreenShot(page, "03-dogs");

 
  await page.getByText('K9-DL-01').click();
  await ScreenShot(page, "04-dalmation");

  linkLists = await page.getByRole('link', {'name': 'Add to Cart'}).all();
  found = false;
  for (const link of linkLists) {
     const href = await link.getAttribute('href');
     if( href.indexOf("EST-9") != -1 ) {
         found = true;
         await link.click();
         break;
     }
  }
  if(!found) {
      console.error("Add to cart link not found for EST-9");
      return;
  }
  await ScreenShot(page, "05-cart");

  let cartAmounts = await page.getByRole("textbox").all();
  let foundCartAmountForEst9 = 0;
  for (const cartAmount of cartAmounts) {
      let sku = await cartAmount.getAttribute('name');
      if(sku == 'EST-9') {
          let val = await cartAmount.inputValue();
          foundCartAmountForEst9 = val;
      }
  }
  if(foundCartAmountForEst9 == 1) {
    console.log("OK");
  } else {
    console.log("failed");
  }

  await browser.close();
})();
