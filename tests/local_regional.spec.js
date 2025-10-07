const { chromium, expect, test } = require("@playwright/test");

test("should use a proxy", async () => {
  const browser = await chromium.launch({
    proxy: {
      server: "http://142.111.48.253:7030",
      username: "xrptwzup",
      password: "58xm3klu1gng",
    },
  });

  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto("https://httpbin.org/ip");
  const content = await page.textContent("body");
  console.log(content);
  expect(content).toContain("origin");

  await browser.close();
});
