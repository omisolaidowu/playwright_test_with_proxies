const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch();

  //  set up two different contexts with different proxies
  const context1 = await browser.newContext({
    proxy: { server: "116.101.76.130:2058" },
  });

  const context2 = await browser.newContext({});

  const page1 = await context1.newPage();
  const page2 = await context2.newPage();
  await page1.goto("https://httpbin.io/ip");
  await page2.goto("https://httpbin.io/ip");
  const content = await page1.content();
  const content2 = await page2.content();

  console.log("content1:", content);
  console.log("content2:", content2);
  await browser.close();
})();
