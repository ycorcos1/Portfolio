// Run after "npm run build" with Playwright and Chromium available locally.
// Serve only the compiled files. Never contact AWS, EmailJS or other external services.
const { chromium } = require("playwright");
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const http = require("node:http");
const { once } = require("node:events");
const { root, origin: production, serveBuild } = require("./ci/local-site.cjs");
assert(fs.existsSync(path.join(root, "index.html")), "Build the site first");

async function check(browser, width, origin) {
  const page = await browser.newPage({
    viewport: { width, height: 880 },
    hasTouch: width < 740,
    reducedMotion: "reduce",
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.setDefaultTimeout(4000);
  await serveBuild(page, origin);
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async (value) => {
          window.lastCopy = value;
        },
      },
      configurable: true,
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
  await page.goto(origin + "/index.html?from=test#main");
  await loaded("Yahav Corcos");
  assert.equal(page.url(), origin + "/?from=test#main");
  const folder = await page.locator('meta[name="publications"]').getAttribute("content");
  assert.match(folder, /^\/static\/share\/[a-f0-9]{16}$/);
  if (width === 390) {
    const demo = await page.getByRole("button", { name: "Apply fix" }).boundingBox();
    assert(demo.y + demo.height <= 844, "Mobile demo should fit on the first screen");
  }
  const download = page.locator(".hero a[download]");
  assert.equal(await download.getAttribute("href"), folder + "/Yahav-Corcos-Resume.pdf");
  await page.goto(origin);
  await loaded("Yahav Corcos");

  async function checkArcade() {
    await page.locator(".arcade-hud").waitFor();
    assert(
      await page.evaluate(async () => {
        await document.fonts.ready;
        const title = document.querySelector(".intro h1");
        const city = document.querySelector(".arcade-sky");
        const source = getComputedStyle(city).backgroundImage;
        if (!source.startsWith('url("')) return false;
        const skyline = new Image();
        skyline.src = source.slice(5, -2);
        await skyline.decode();
        return (
          getComputedStyle(title).fontFamily.includes("YCArcade") &&
          document.fonts.check("16px YCArcade") &&
          skyline.naturalWidth > 0 &&
          document.documentElement.scrollWidth <= innerWidth
        );
      }),
      "Arcade visuals should load without horizontal overflow"
    );
  }
  assert(!(await page.locator(".arcade-hud").isVisible()));
  if (width < 740) {
    const photo = page.locator(".portrait");
    const theme = () => page.locator('meta[name="theme-color"]').getAttribute("content");
    const original = await theme();
    const retro = () => page.evaluate(() => document.body.classList.contains("theme-retro"));
    await photo.tap();
    assert.equal(await retro(), false);
    await photo.tap();
    assert.equal(await retro(), true);
    await checkArcade();
    await photo.tap();
    await photo.tap();
    assert.equal(await retro(), false);
    const touch = { pointerType: "touch", isPrimary: true };
    await page.clock.install();
    await photo.dispatchEvent("pointerdown", touch);
    await photo.dispatchEvent("pointercancel", touch);
    await page.clock.fastForward(1300);
    assert.equal(await retro(), false);
    await photo.dispatchEvent("pointerdown", touch);
    await page.clock.fastForward(1300);
    await photo.dispatchEvent("pointerup", touch);
    assert.equal(await retro(), true);
    assert.equal(await page.locator(".lab-dialog").isVisible(), false);
    await photo.press("Enter");
    assert.equal(await theme(), original);
    assert.equal(await retro(), false);
  }
  if (width === 1366) {
    const portrait = page.locator(".portrait");
    await portrait.waitFor();
    await portrait.press("Enter");
    await checkArcade();
    await portrait.press("Enter");
    assert(!(await page.locator(".arcade-hud").isVisible()));
    const isLight = () => page.evaluate(() => document.body.classList.contains("light"));
    if (!(await isLight())) await page.getByRole("button", { name: "Switch color theme" }).click();
    await page.clock.install();
    for (const retro of [true, false]) {
      await portrait.dispatchEvent("pointerdown");
      await page.clock.fastForward(3100);
      await portrait.dispatchEvent("pointerup");
      if (retro) await checkArcade();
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
  const mail = page.locator(".email-address");
  const address = await mail.innerText();
  assert.equal(await mail.getAttribute("href"), "mailto:" + address);
  await page.getByRole("button", { name: "Copy email" }).click();
  assert.equal(await page.evaluate(() => window.lastCopy), address);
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
  const advance = page.getByRole("button", { name: "Next step", exact: true });
  await advance.click();
  assert.equal(
    await page.getByRole("button", { name: "Lambda", exact: true }).getAttribute("aria-pressed"),
    "true"
  );
  await page.locator(".flow p").filter({ hasText: "assembles" }).waitFor();
  if (width === 1366) {
    await page.clock.fastForward(3500);
    assert.equal(await page.locator(".flow-path [aria-pressed=true]").innerText(), "Lambda");
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.getByRole("button", { name: "Play flow" }).click();
    await page.clock.fastForward(3300);
    await page.getByRole("button", { name: "Replay" }).waitFor();
    await page.getByRole("button", { name: "Replay" }).click();
    await page.getByRole("button", { name: "Pause" }).click();
    await page.getByRole("button", { name: "Play flow" }).click();
    await page.emulateMedia({ reducedMotion: "reduce" });
    await advance.waitFor();
    await page.clock.fastForward(3400);
    assert.equal(await page.locator(".flow-path [aria-pressed=true]").innerText(), "Monaco");
  }
  await page.getByRole("button", { name: "Copy share link" }).click();
  const link = await page.evaluate(() => window.lastCopy);
  assert.equal(link, origin + folder + "/codesensei.html");
  await page.goto(link);
  await loaded("CodeSensei");
  assert.equal(page.url(), origin + "/projects/codesensei");
  await page.evaluate(() => Object.defineProperty(navigator, "clipboard", { value: undefined }));
  await page.getByRole("button", { name: "Copy share link" }).click();
  assert.equal(await page.getByLabel("Copy manually").inputValue(), link);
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
  await page.getByText("Mar 2026 to Present").waitFor();
  const role = page.getByRole("heading", { name: /Perpetual/, level: 2 }).getByRole("button");
  await role.focus();
  await role.press("Enter");
  assert.equal(await role.getAttribute("aria-expanded"), "true");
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
        const { origin: target, pathname } = new URL(href);
        if (target === origin && pathname !== "/projects") {
          assert(
            pathname.startsWith("/static/") &&
              fs.existsSync(path.join(root, decodeURIComponent(pathname))),
            "Broken project link: " + href
          );
        }
        assert(
          [origin, "https://github.com", "https://www.youtube.com"].includes(target),
          "Unexpected project link at " + page.url() + " to " + target
        );
      }
      assert.equal(await page.getByRole("link", { name: /live site/i }).count(), 0);
    }
    for (const url of urls) {
      const slug = new URL(url).pathname.split("/").pop();
      const share = folder + "/" + slug;
      const html = fs.readFileSync(path.join(root, share + ".html"), "utf8");
      assert(html.includes('property="og:image" content="' + production + share + '.jpg"'));
      assert(html.includes('name="twitter:card" content="summary_large_image"'));
      assert(fs.statSync(path.join(root, share + ".jpg")).size > 1000);
      await page.goto(width === 1366 ? origin + share + ".html" : url);
      await page.getByText("← Back to Projects").waitFor();
      await loaded(/.+/);
      assert.equal(page.url(), url);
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
  await page.goto(origin + "/missing-page");
  await loaded("Lost the thread?");
  await page.getByLabel("Find a project").fill("CodeSensei");
  await page.getByText("Search projects", { exact: true }).click();
  await page.locator(".project-tile").first().waitFor();
  assert.equal(await page.locator(".project-tile").count(), 1);
  // New home features
  await page.goto(origin);
  await loaded("Yahav Corcos");
  if (width === 390) {
    await page.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
    const issues = await page.evaluate(async () =>
      (
        await window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] })
      ).violations.map((v) => [v.id, v.impact, v.nodes.map((n) => n.target)])
    );
    console.log("Homepage accessibility", JSON.stringify(issues));
    assert(!issues.some((v) => ["critical", "serious"].includes(v[1])));
  }
  const offline = await page.locator(".offline-link").getAttribute("href");
  const copy = fs.readFileSync(path.join(root, offline), "utf8");
  assert(
    copy.includes("CodeSensei") && copy.includes("Project directory") && !copy.includes("<script")
  );
  await page.locator(".ask-launch").click();
  await page.getByRole("button", { name: "AWS experience" }).click();
  await page
    .locator(".guide-log")
    .getByText(/Bedrock/)
    .waitFor();
  assert.equal(await page.locator(".guide-typing").count(), 0);
  const replies = page.locator(".guide-log div p:not(.asked)");
  const first = await replies.last().innerText();
  await page.getByRole("button", { name: "AWS experience" }).click();
  assert.notEqual(await replies.last().innerText(), first);
  assert.equal(await page.locator(".guide-thinking").count(), 0);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const input = page.locator(".guide-input input");
  await input.fill("CodeSensei");
  await input.press("Enter");
  await page.locator(".guide-thinking").waitFor();
  const typing = page.locator(".guide-typing");
  await page.clock.fastForward(925);
  await typing.waitFor();
  await page.getByText("What stack does it use?").click();
  await page.clock.fastForward(925);
  await typing.waitFor();
  await page.clock.fastForward(2000);
  await typing.waitFor({ state: "detached" });
  assert.equal(await page.locator(".guide-log a").count(), 4);
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const prompt of ["go on", "another example", "more"]) {
    await input.fill(prompt);
    await input.press("Enter");
  }
  const examples = (await replies.allTextContents()).slice(-3);
  assert.equal(new Set(examples).size, 3);
  assert(examples.every((line) => /highlight a function|line numbers|earlier comments/.test(line)));
  await input.fill("What was hardest?");
  await input.press("Enter");
  assert.match(await replies.last().innerText(), /One challenge for CodeSensei/);
  await page.getByLabel("Close assistant").click();
  const dot = page.locator(".secret-dot");
  await dot.dispatchEvent("pointerdown");
  await dot.dispatchEvent("pointerleave");
  await page.locator(".portrait").dispatchEvent("pointerdown");
  await page.locator(".portrait").dispatchEvent("pointercancel");
  await dot.dispatchEvent("click", { detail: 1 });
  assert(!(await page.locator(".lab-dialog").isVisible()));
  if (width < 740) await dot.tap();
  else await dot.click();
  const lab = page.locator(".lab-dialog");
  for (const mode of [
    "Digital rain",
    "Party",
    "Gravity",
    "Terminal",
    "Pair the Stack",
    "Spot the Bug",
  ]) {
    await lab.getByRole("button", { name: mode }).click();
    if (mode === "Terminal") {
      await lab.locator("input").fill("ls");
      await lab.locator("input").press("Enter");
      await lab.getByText(/CodeSensei/).waitFor();
    }
    await lab.getByText("← Arcade").click();
  }
  await lab.getByText(/Full stack explorer/).waitFor();
  await page.keyboard.press("Escape");
  console.log("Interactions passed at " + width);
  await page.goto(origin + "/resume");
  await loaded("Yahav Corcos");
  await page.getByRole("button", { name: "Print / Save PDF" }).waitFor();
  const file = page.waitForEvent("download");
  await page.getByRole("link", { name: "Download PDF" }).click();
  const pdf = await file;
  assert.equal(pdf.suggestedFilename(), "Yahav-Corcos-Resume.pdf");
  assert.equal(
    fs
      .readFileSync(await pdf.path())
      .subarray(0, 5)
      .toString(),
    "%PDF-"
  );
  assert.deepEqual(errors, []);
  await page.close();
  console.log("Navigation passed at " + width + "px");
}
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  // Chrome's download manager needs an HTTP response, even when the page is intercepted.
  const server = http.createServer((req, res) => {
    if (!/^\/static\/share\/[a-f0-9]{16}\/Yahav-Corcos-Resume\.pdf$/.test(req.url)) {
      res.writeHead(404).end();
      return;
    }
    res.setHeader("Content-Type", "application/pdf");
    fs.createReadStream(path.join(root, req.url))
      .on("error", () => res.destroy())
      .pipe(res);
  });
  try {
    server.listen(0, "127.0.0.1");
    await once(server, "listening");
    const origin = "http://127.0.0.1:" + server.address().port;
    for (const width of [1366, 390, 320]) await check(browser, width, origin);
  } finally {
    server.close();
    await browser.close();
  }
})().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
