// Playwright sees a secure origin, but every request is served from disk or blocked.
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(process.env.BUILD_PATH || "build");
const origin = "https://www.yahavcorcos.com";

async function serveBuild(page, site = origin) {
  await page.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.origin !== site) return route.abort();
    if (site !== origin && url.pathname.endsWith(".pdf")) return route.continue();
    let file = path.resolve(root, "." + decodeURIComponent(url.pathname));
    if (!file.startsWith(root + path.sep) && file !== root) return route.abort();
    if (route.request().isNavigationRequest() && !url.pathname.startsWith("/static/")) {
      file = path.join(root, "index.html");
    }
    return fs.statSync(file, { throwIfNoEntry: false })?.isFile()
      ? route.fulfill({ path: file })
      : route.fulfill({ status: 404 });
  });
}

module.exports = { root, origin, serveBuild };
