// Render the same résumé and project tiles as the site. No AWS or external rendering service.
const fs = require("node:fs");
const path = require("node:path");
const { createHash } = require("node:crypto");
const assert = require("node:assert/strict");
const { root, origin, serveBuild } = require("./local-site.cjs");
const manifestFile = path.join(root, "asset-manifest.json");
const indexFile = path.join(root, "index.html");
const manifest = JSON.parse(fs.readFileSync(manifestFile, "utf8"));
const index = fs.readFileSync(indexFile, "utf8");
const edition = createHash("sha256")
  .update(index)
  .update(fs.readFileSync(__filename))
  .update(fs.readFileSync(manifestFile))
  .digest("hex")
  .slice(0, 16);
const folder = "/static/share/" + edition;
const output = path.join(root, folder);

function save(name, data) {
  fs.writeFileSync(path.join(output, name), data);
  manifest.files["share/" + name] = folder + "/" + name;
}

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

// Crawlers need HTML before JavaScript runs. A human opening an old shared
// link always reaches the latest case study, even after a later deployment.
function sharePage({ slug, name, description }) {
  const title = escapeHtml(name) + " | Yahav Corcos";
  const summary = escapeHtml(description);
  const url = origin + folder + "/" + slug;
  const project = "/projects/" + slug;
  return `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${summary}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}.html">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${summary}">
<meta property="og:image" content="${url}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${title}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${summary}">
<meta name="twitter:image" content="${url}.jpg">
<script>location.replace("${project}" + location.search + location.hash)</script>
</head><body><h1>${title}</h1><p>${summary}</p><a href="${project}">Open case study</a></body></html>`;
}

const cardCSS = `
#share-card {
  position:fixed; inset:0; z-index:1000; width:1200px; height:630px; overflow:hidden;
  padding:68px 72px; font:600 28px/1.25 Arial,sans-serif; color:#f1f5ff;
  background:radial-gradient(ellipse at 94% 48%,color-mix(in srgb,var(--accent) 31%,#0c1426),#090e18 67%);
}
#share-card .owner {display:flex;align-items:center;gap:18px;letter-spacing:-1px}
#share-card .owner b {border-radius:16px;font-size:26px;letter-spacing:-3px;padding:10px 13px 10px 10px;background:var(--accent);color:#090e18}
#share-card .name {position:absolute;left:72px;top:202px;width:532px;letter-spacing:-.06em;line-height:1.06;font-weight:700}
#share-card .tools {color:var(--accent);width:525px;font:500 25px/1.45 Arial,sans-serif;letter-spacing:0;margin-top:24px}
#share-card .address {position:absolute;bottom:68px;left:72px;color:#b1bfd5;font:23px monospace}
#share-card .art {position:absolute;top:147px;right:64px;width:330px;height:224px;transform:scale(1.5);transform-origin:top right;border-radius:18px;overflow:hidden;border:1px solid #ffffff40;box-shadow:0 20px 80px #04091699;background:#111c30;display:grid;place-items:center}
#share-card .art > * {width:100%;height:100%;object-fit:contain;aspect-ratio:auto}
#share-card .art > b {display:grid;place-items:center;font-size:90px;color:var(--accent)}
#share-card .tile-preview {padding:5%}
#share-card .tile-preview > div {font-size:15px}
`;

async function renderCard(tile) {
  return tile.evaluate(async (element) => {
    const name = element.querySelector("h2").firstChild.textContent;
    const card = document.createElement("div");
    card.id = "share-card";
    card.style.setProperty("--accent", getComputedStyle(element).getPropertyValue("--accent-dark"));
    card.innerHTML =
      '<div class="owner"><b>YC</b>Yahav Corcos</div><div class="name"><span></span><div class="tools"></div></div><div class="address">yahavcorcos.com</div><div class="art"></div>';
    card.querySelector(".name span").textContent = name.split(" (")[0];
    card.querySelector(".tools").textContent = element.querySelector(".stack").textContent;
    const preview =
      element.querySelector(".tile-preview, img")?.cloneNode(true) || document.createElement("b");
    if (preview.tagName === "B") preview.textContent = name.slice(0, 2);
    card.querySelector(".art").append(preview);
    document.body.append(card);
    if (preview.tagName === "IMG") {
      preview.loading = "eager";
      await preview.decode();
    }
    const title = card.querySelector(".name");
    for (let size = 86; size >= 36; size -= 2) {
      title.style.fontSize = size + "px";
      if (title.scrollWidth <= 532 && title.offsetHeight <= 280) break;
    }
    if (title.scrollWidth > 532 || title.offsetHeight > 280)
      throw new Error("Card overflow for " + name);
    return {
      slug: element.pathname.split("/").pop(),
      name,
      description: element.querySelector("p").textContent,
    };
  });
}

async function publish(browser) {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    reducedMotion: "reduce",
    colorScheme: "dark",
  });
  await serveBuild(page);
  fs.mkdirSync(output, { recursive: true });
  await page.goto(origin + "/resume");
  await page.locator(".resume .dates").first().waitFor();
  await page.emulateMedia({ media: "print" });
  await page.evaluate(() => {
    document.title = "Yahav Corcos | Résumé";
  });
  const pdf = await page.pdf({
    format: "Letter",
    printBackground: false,
    margin: { top: "0.46in", bottom: "0.42in", left: "0.55in", right: "0.55in" },
  });
  assert.equal(
    pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)?.length,
    1,
    "Résumé must fit on one page"
  );
  save("Yahav-Corcos-Resume.pdf", pdf);
  await page.emulateMedia({ media: "screen" });
  const resume = await page.locator(".resume").evaluate((el) => {
    const copy = el.cloneNode(true);
    copy.querySelector(".resume-actions").remove();
    for (const link of copy.querySelectorAll("a"))
      link.href = new URL(link.getAttribute("href"), location.href).href;
    return copy.innerHTML;
  });
  const projects = [];
  const slugs = new Set();
  for (const query of ["", "?area=Archive"]) {
    await page.goto(origin + "/projects" + query);
    await page.locator(".project-tile").first().waitFor();
    await page.addStyleTag({ content: cardCSS });
    for (const tile of await page.locator(".project-tile").all()) {
      const project = await renderCard(tile);
      const { slug } = project;
      assert(/^[a-z0-9-]+$/.test(slug) && !slugs.has(slug), "Invalid project slug");
      projects.push(
        `<details><summary>${escapeHtml(project.name)}</summary><p>${escapeHtml(project.description)}</p><a href="${origin}/projects/${slug}">View online ↗</a></details>`
      );
      slugs.add(slug);
      save(slug + ".jpg", await page.screenshot({ type: "jpeg", quality: 90 }));
      save(slug + ".html", sharePage(project));
      await page.locator("#share-card").evaluate((card) => card.remove());
    }
  }
  save(
    "portfolio.html",
    `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Yahav Corcos | Offline portfolio</title>
  <style>body{font:1rem/1.6 system-ui;max-width:48rem;margin:3rem auto;padding:0 5%;overflow-wrap:anywhere}a{color:#2453ae;margin-right:1rem}details,h2{border-top:1px solid #909baa70;padding:1rem 0}summary{cursor:pointer;font-weight:600}svg{width:1em;height:1em} @media(prefers-color-scheme:dark){body{background:#0b1326;color:#ecf1ff}a{color:#9dbdff}}</style>
  <main><a href="#directory">Browse ${slugs.size} projects ↓</a>${resume}<h2 id="directory">Project directory</h2>${projects.join("")}</main></html>`
  );
  fs.writeFileSync(
    indexFile,
    index.replace("</head>", '<meta name="publications" content="' + folder + '"></head>')
  );
  fs.writeFileSync(manifestFile, JSON.stringify(manifest, null, 2));
  console.log("Generated one-page résumé and " + slugs.size + " social previews in " + folder);
}

async function run() {
  const executablePath =
    process.env.CHROMIUM_PATH ||
    (fs.existsSync("/usr/bin/google-chrome") ? "/usr/bin/google-chrome" : undefined);
  if (!process.env.CI && !fs.existsSync(path.join(__dirname, "node_modules/playwright"))) {
    console.warn("Skipping PDF and sharing cards. See README for the release build prerequisites.");
    return;
  }
  const { chromium } = require("playwright");
  const browser = await chromium.launch({ executablePath });
  try {
    await publish(browser);
  } finally {
    await browser.close();
  }
}
run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
