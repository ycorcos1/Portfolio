// src/utils/mediaLoader.js
export function loadProjectMedia(subfolder) {
  // Match extensions
  const VIDEO_RE = /\.(mp4|mov|m4v|webm|ogg)$/i;

  // Prefer CRA's require.context
  let ctx;
  try {
    // eslint-disable-next-line global-require
    ctx = require.context(
      "../assets/images/projects",
      true,
      /\.(png|jpe?g|gif|svg|webp|mp4|mov|m4v|webm|ogg)$/i
    );
  } catch (_) {
    ctx = null;
  }
  if (!ctx) return { cover: null, media: [] };

  // Collect files from the requested subfolder
  const prefix = `./${subfolder}/`;
  const keys = ctx.keys().filter((k) => k.startsWith(prefix));

  const items = keys.map((k) => {
    const src = ctx(k);
    const filename = k.split("/").pop() || "";
    const lower = filename.toLowerCase();

    const type = VIDEO_RE.test(lower) ? "video" : "image";
    const alt = filename.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
    const isCover =
      lower.includes("cover") ||
      lower.startsWith("cover.") ||
      lower.endsWith(".cover");

    return { src, type, alt, isCover };
  });

  // pick cover first, then everything else
  const cover = items.find((i) => i.isCover)?.src || null;
  const media = items
    .filter((i) => !i.isCover)
    .map(({ src, type, alt }) => ({ src, type, alt }));

  return { cover, media };
}
