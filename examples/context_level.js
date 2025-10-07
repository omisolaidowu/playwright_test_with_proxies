const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch();

  const url = "https://httpbin.io/ip";

  // set up two different contexts with different proxies
  try {
    const context1 = await browser.newContext({
      proxy: { server: "http://116.101.76.130:2058" },
    });

    const page1 = await context1.newPage();
    await page1.goto(url, { timeout: 10000 });
    content1 = await page1.content();
    console.log("content1:", content1);
    await context1.close();
  } catch (err) {
    console.error("Context1 error:", err.message);
  }

  try {
    const context2 = await browser.newContext({
      proxy: { server: "20.252.53.196:3128" },
    }); // no proxy
    const page2 = await context2.newPage();
    await page2.goto(url);
    content2 = await page2.content();
    console.log("content2:", content2);
    await context2.close();
  } catch (err) {
    console.error("Context2 error:", err.message);
  }

  await browser.close();
})();
