// Retro mode is temporary. Only the light/dark choice is saved.
let light = false;

function applyTheme(retro = false) {
  document.body.classList.toggle("theme-retro", retro);
  document.body.classList.toggle("light", light && !retro);
  const surface = getComputedStyle(document.body).getPropertyValue("--surface").trim();
  if (surface) document.querySelector('meta[name="theme-color"]')?.setAttribute("content", surface);
}

export function initializeTheme() {
  light = window.matchMedia?.("(prefers-color-scheme: light)").matches ?? false;
  try {
    const saved = localStorage.getItem("yc-color");
    if (saved) light = saved === "light";
  } catch {
    // Use the system preference when storage is unavailable.
  }
  applyTheme();
}

export function toggleTheme() {
  light = !light;
  applyTheme();
  try {
    localStorage.setItem("yc-color", light ? "light" : "dark");
  } catch {
    // Theme switching also works with storage blocked.
  }
}

export function toggleRetro() {
  applyTheme(!document.body.classList.contains("theme-retro"));
}
