// Run after "npm run build" with Playwright and Chromium available locally.
// Serve only the compiled files. Never contact AWS, EmailJS or other external services.
const { chromium } = require("playwright");
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const root = path.resolve(process.env.BUILD_PATH || "build");
const origin = "http://localhost:4200";
assert(fs.existsSync(path.join(root, "index.html")), "Build the site first");

async function check(browser, width) {
  const page = await browser.newPage({ viewport: { width, height: 880 }, reducedMotion: "reduce" });
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  page.setDefaultTimeout(4000);
  await page.route("**/*", route => {
    const url = new URL(route.request().url());
    if (url.origin !== origin) return route.abort();
    const file = path.resolve(root, "." + decodeURIComponent(url.pathname));
    if (!file.startsWith(root + path.sep) && file !== root) return route.abort();
    return route.fulfill({ path: route.request().isNavigationRequest() ? path.join(root, "index.html") : file });
  });

  async function loaded(text) {
    try {
      await page.locator("main h1").filter({ hasText: text }).first().waitFor();
      assert.deepEqual(errors, []);
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "page overflow");
    } catch (error) {
      throw new Error([page.url(), ...errors, error.message].join(" | "));
    }
  }
  async function nav(name, heading) {
    const bar = page.getByRole("navigation").first();
    const toggle = bar.getByRole("button", { name: "Toggle menu" });
    if (await toggle.isVisible()) await toggle.click();
    await bar.getByRole("link", { name, exact: true }).click();
    await loaded(heading);
  }
  await page.goto(origin);
  await loaded("Yahav Corcos");
  console.log(width, "scrollTo returns", await page.evaluate(() => typeof window.scrollTo({top:0})?.then));
  await page.getByRole("link", { name: "View Projects", exact:true }).first().click();
  await loaded("Projects");
  await page.getByRole("heading", { name:"CodeSensei", exact:true }).first().click();
  await loaded("CodeSensei");
  await page.goBack();
  await loaded("Projects");
  await nav("Home", "Yahav Corcos");
  await page.getByRole("link", { name:"Contact Me", exact:true }).first().click();
  await loaded("Contact");
  await nav("About", "About");
  await nav("Experience", "Experience");
  await nav("Projects", "Projects");
  await nav("Home", "Yahav Corcos");
  await page.close();
  console.log("Navigation passed at " + width + "px");
}
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  try {
    for (const width of [1366, 390, 320]) await check(browser, width);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error.message); process.exitCode = 1; });
