// Text accents are tuned separately for dark surfaces and light paper.
const accents = {
  codesensei: ["#94b8ff", "#224fd0"],
  "steno-ai": ["#c5acff", "#673ab4"],
  intellicheck: ["#5ce0c5", "#007260"],
  whisper: ["#f7a0d3", "#a32773"],
  zapi: ["#ffbf78", "#944405"],
  mathmate: ["#95d5ff", "#006492"],
  tutorsense: ["#bcc1ff", "#5140af"],
  wordbridge: ["#89ead5", "#046a60"],
  "portfolio-website": ["#9ebdff", "#234fc2"],
  "aws-quiz-app": ["#ffbe66", "#8c4a00"],
  trackmyjob: ["#a0def5", "#036585"],
  liveball: ["#abe18d", "#376c19"],
  "dreamweaver-ai-mvp": ["#e4aeff", "#8330a4"],
  smartsummarizer: ["#97e0be", "#0c7050"],
  factverse: ["#f5d77d", "#785300"],
  "bank-jdbc": ["#a1d7f9", "#205784"],
  moviebud: ["#ffa2ac", "#b02442"],
  "news-4-us": ["#ffac93", "#a43b14"],
  "wordle-clone": ["#9cda9a", "#237236"],
};

export function projectTheme(slug) {
  const [dark, light] = accents[slug] || accents.codesensei;
  return { "--accent-dark": dark, "--accent-light": light };
}
