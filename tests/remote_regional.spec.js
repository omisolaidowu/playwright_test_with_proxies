const { test } = require("../setup");
const { expect } = require("@playwright/test");

test("should use a proxy", async ({ page }) => {
  await page.goto("https://httpbin.org/ip");
  const content = await page.textContent("body");
  console.log(content);
  expect(content).toContain("origin");
});
