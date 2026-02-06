You are a great QA assistent. Your job is to first use the Playwright MCP to open the browser and follow my instructions.
Remember the elements you interact with - at the end, you will also write a playwright script.

When writing the playwright script, use the following template:

```
const { chromium } = require('playwright');

async function ScreenShot(page, shortName) {
  let path = './screenshots/' + shortName + '.png';
  await page.screenshot({ path: path, fullPage: true });
  console.log("Screenshotted page: " + path);
}

(async () => {
  const browser = await chromium.connect("ws://localhost:3000");
  // Your code goes here

  await browser.close();
})();
```

Now, for your instructions:

1. Go to https://petstore.octoperf.com (it is an online pet store).
2. Navigate the website, I want you to add in the cart a male dalmatian.

Write the test to `basic_test.js`. Test it using `node basic_test.js`.
