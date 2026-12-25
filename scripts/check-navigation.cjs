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
  page.on("pageerror", (e) => errors.push(e.message));
  page.setDefaultTimeout(4000);
  await page.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.origin !== origin) return route.abort();
    const file = path.resolve(root, "." + decodeURIComponent(url.pathname));
    if (!file.startsWith(root + path.sep) && file !== root) return route.abort();
    return route.fulfill({
      path: route.request().isNavigationRequest() ? path.join(root, "index.html") : file,
    });
  });

  async function loaded(text) {
    try {
      await page.locator("main h1").filter({ hasText: text }).first().waitFor();
      assert.deepEqual(errors, []);
      assert(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        "page overflow"
      );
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

  if (width === 1366) {
    const portrait = page.locator(".portrait");
    await portrait.waitFor();
    const isLight = () => page.evaluate(() => document.body.classList.contains("light"));
    if (!(await isLight())) await page.getByRole("button", { name: "Switch color theme" }).click();
    await page.clock.install();
    for (const retro of [true, false]) {
      await portrait.dispatchEvent("pointerdown");
      await page.clock.fastForward(3100);
      await portrait.dispatchEvent("pointerup");
      assert.equal(
        await page.evaluate(() => document.body.classList.contains("theme-retro")),
        retro
      );
    }
    assert(await isLight(), "Leaving retro mode should restore light mode");
    const themeColor = () => page.locator('meta[name="theme-color"]').getAttribute("content");
    assert.equal(await themeColor(), "#f8faff");
    await page.getByRole("button", { name: "Switch color theme" }).click();
    assert.equal(await themeColor(), "#090e18");
    await page.reload();
    await loaded("Yahav Corcos");
    assert.equal(await themeColor(), "#090e18");
  }

  await page.getByRole("link", { name: "View Projects", exact: true }).first().click();
  await loaded("Projects");
  await page.getByRole("heading", { name: "CodeSensei", exact: true }).first().click();
  await loaded("CodeSensei");
  await page.goBack();
  await loaded("Projects");
  await nav("Home", "Yahav Corcos");
  await page.getByRole("link", { name: "Contact Me", exact: true }).first().click();
  await loaded("Contact");
  await nav("About", "About");
  await nav("Experience", "Experience");
  await nav("Projects", "Projects");
  await nav("Home", "Yahav Corcos");
  await page.getByRole("button", { name: "Apply fix", exact: true }).waitFor();
  await page.getByRole("button", { name: "Apply fix" }).click();
  assert((await page.locator("output").innerText()).includes("Guest"));
  await page.getByRole("button", { name: "Undo fix" }).click();
  await page.getByRole("button", { name: "StenoAI" }).click();
  await page.getByRole("button", { name: "Make concise" }).click();
  await page.getByText("Revision 2").waitFor();
  await page.getByRole("button", { name: "IntelliCheck" }).click();
  await page.getByRole("button", { name: "Request document" }).click();
  await page.getByText("Request drafted").waitFor();
  await page.keyboard.press("Control+k");
  const search = page.getByRole("searchbox");
  await search.fill("codeSensei");
  await search.press("Enter");
  await loaded("CodeSensei");
  await page.getByRole("button", { name: "Lambda", exact: true }).click();
  await page.getByRole("button", { name: "Media", exact: true }).click();
  const demo = page.getByRole("link", { name: /Watch CodeSensei demo/ });
  assert((await demo.getAttribute("href")).startsWith("https://www.youtube.com/"));
  await nav("Projects", "Projects");
  await page.getByRole("button", { name: "Mobile", exact: true }).click();
  await page.getByRole("heading", { name: "Whisper" }).click();
  await loaded("Whisper");
  await page.getByText("← Back to Projects").click();
  await loaded("Projects");
  assert(page.url().includes("area=Mobile"));
  await page.getByRole("button", { name: "All", exact: true }).click();
  await page.getByRole("searchbox").fill("lambda");
  assert((await page.locator(".project-tile").count()) > 0);
  await page.getByRole("searchbox").fill("");
  await page.getByRole("button", { name: "Switch color theme" }).click();
  await nav("About", "About");
  await page.getByRole("button", { name: "Switch color theme" }).click();
  await nav("Experience", "Experience");
  await page.getByText("Read about Perpetual", { exact: false }).click();
  await loaded("Software Engineer");
  if (width !== 320) {
    await page.goto(origin + "/projects");
    await loaded("Projects");
    const projectUrls = () =>
      page.locator(".project-tile").evaluateAll((tiles) => tiles.map((tile) => tile.href));
    const urls = await projectUrls();
    await page.getByRole("button", { name: "Archive", exact: true }).click();
    urls.push(...(await projectUrls()));
    assert(urls.length > 0);
    assert.equal(new Set(urls).size, urls.length, "Duplicate project route");

    async function checkProjectLinks() {
      const links = await page
        .locator("main a[href]")
        .evaluateAll((items) => items.map((a) => a.href));
      for (const href of links) {
        const target = new URL(href).origin;
        assert(
          [origin, "https://github.com", "https://www.youtube.com"].includes(target),
          "Unexpected project link at " + page.url() + " to " + target
        );
      }
      assert.equal(await page.getByRole("link", { name: /live site/i }).count(), 0);
    }
    for (const url of urls) {
      await page.goto(url);
      await page.getByText("← Back to Projects").waitFor();
      await loaded(/.+/);
      await checkProjectLinks();
      const media = page.getByRole("button", { name: "Media", exact: true });
      if (await media.count()) {
        await media.click();
        await page.locator("main a.video-link, main img, main video").first().waitFor();
        await checkProjectLinks();
      }
    }
    console.log("Checked links and media on " + urls.length + " projects at " + width + "px");
  }
  await page.goto(origin + "/projects/not-a-project");
  await loaded("Projects");
  await page.goto(origin + "/experience/unknown");
  await loaded("Experience");
  console.log("Interactions passed at " + width);
  await page.goto(origin + "/resume");
  await loaded("Yahav Corcos");
  await page.getByRole("button", { name: "Print / Save PDF" }).waitFor();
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
})().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
