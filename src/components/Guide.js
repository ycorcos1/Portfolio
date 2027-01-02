import { phrase } from "./guideReplies";
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ProjectList } from "../assets/data/ProjectList";
import { ExperienceList } from "../assets/data/ExperienceList";
import { skills } from "../assets/data/Skills";
import { email } from "../utils/publication";

const facts = [
  [
    "intro",
    "background about yourself introduction who interests location NYC new york",
    "Yahav is an AI engineer and software developer in New York City. He builds full-stack applications and AI systems that automate repetitive work.",
    "About Yahav",
    "/about",
  ],
  [
    "fit",
    "hire strengths value fit standout why hiring recruiter",
    "Yahav has worked across AI integration, application development and testing. At Perpetual, he integrated 80–100 automated tests with Azure DevOps, cutting regression testing from hours to minutes.",
    "See his work at Perpetual",
    "/experience/perpetual",
  ],
  [
    "cloud",
    "aws amazon cloud architecture serverless deployment lambda s3 bedrock infrastructure",
    "StenoAI stores documents in S3 and drafts letters with Amazon Bedrock. In CodeSensei, Lambda prepares the context for a code review. GitHub Actions builds and tests this portfolio. S3 hosts the files behind CloudFront.",
    "Explore StenoAI",
    "/projects/steno-ai",
  ],
  [
    "ai",
    "ai machine learning artificial intelligence models llm systems projects built best demonstrate",
    "Start with CodeSensei for inline AI code review. StenoAI uses case files to draft legal letters, and IntelliCheck combines rules with model analysis to review company registrations.",
    "Compare AI projects",
    "/projects?area=AI",
  ],
  [
    "skills",
    "skills tech stack tools frameworks languages technologies programming",
    "His toolkit includes " +
      Object.values(skills.categories)
        .map((x) => x.slice(0, 3).join(", "))
        .join(", ") +
      ".",
    "All skills",
    "/resume",
  ],
  [
    "work",
    "experience jobs previous history career professional companies employers",
    "His experience spans full-stack software development at PS Medical Systems, engineering and project management at Perpetual, and an AI fellowship at Gauntlet AI.",
    "Full timeline",
    "/experience",
  ],
  [
    "current",
    "treasury current role currently now",
    "His current role is " +
      ExperienceList[0].title +
      " at the " +
      ExperienceList[0].company +
      ", since March 2026. No additional role details are published.",
    "Experience",
    "/experience",
  ],
  [
    "school",
    "education degree college studied university graduate",
    "Yahav studied computer science at Queens College, CUNY, graduating in 2023.",
    "Education and credentials",
    "/about",
  ],
  [
    "resume",
    "resume cv pdf download",
    "You can download the one-page PDF or read the web version.",
    "Open résumé",
    "/resume",
  ],
  [
    "contact",
    "contact reach email linkedin connect get touch",
    "Email Yahav at " + email + " or connect on LinkedIn.",
    "Contact Yahav",
    "/contact",
  ],
  [
    "test",
    "automation impact testing qa testim regression results metrics",
    "" + ExperienceList.find((r) => r.slug === "perpetual").highlights[0],
    "Testing and automation",
    "/experience/perpetual",
  ],
  ...ProjectList.map((p) => [
    p.slug,
    p.name + " " + p.name + " " + p.skills,
    p.description,
    "Explore " + p.name,
    "/projects/" + p.slug,
    p,
  ]),
  ...ExperienceList.filter((r) => r.expanded).map((r) => [
    r.slug,
    r.company + " " + r.company + " " + r.title,
    r.highlights[0],
    "Read about " + r.company,
    "/experience/" + r.slug,
  ]),
];
// Local TF-IDF search. Only return published text and never send the question anywhere.
function words(text) {
  return (
    text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .match(/[a-z0-9]+/g)
      ?.filter(
        (w) =>
          w.length > 1 &&
          ![
            "your",
            "his",
            "can",
            "you",
            "for",
            "does",
            "what",
            "how",
            "and",
            "the",
            "who",
            "about",
            "tell",
            "has",
            "have",
            "yahav",
            "corcos",
            "with",
            "that",
            "are",
            "did",
            "where",
            "any",
            "work",
            "from",
            "into",
            "this",
            "is",
            "me",
            "he",
            "in",
            "it",
            "to",
            "on",
            "of",
            "do",
            "my",
          ].includes(w)
      ) || []
  );
}
const documents = facts.map(([id, keys, answer]) =>
  words(id + " " + keys + " " + keys + " " + answer)
);
const weights = new Map(
  [...new Set(documents.flat())].map((word) => [
    word,
    Math.log(1 + documents.length / documents.filter((d) => d.includes(word)).length),
  ])
);
function vector(tokens) {
  const counts = new Map();
  for (const word of tokens) counts.set(word, (counts.get(word) || 0) + 1);
  const pairs = Array.from(counts, ([w, n]) => [w, (1 + Math.log(n)) * (weights.get(w) || 0)]);
  const norm = Math.hypot(...pairs.map(([, x]) => x)) || 1;
  return new Map(pairs.map(([w, x]) => [w, x / norm]));
}
const vectors = documents.map(vector);
function answer(q, previous) {
  if (/^(hi|hey|hello|hi there|hey there)[!.? ]*$/i.test(q))
    return ["hello", "", "", "Meet Yahav", "/about"];
  if (/^(thanks|thank you|thanks a lot|thank you so much)[!.? ]*$/i.test(q))
    return ["thanks", "", "", "Browse projects", "/projects"];
  if (previous && /^(tell me more|go on|what else|another example|more)[!.? ]*$/i.test(q))
    return facts.find((f) => f[0] === previous[0]) || previous;
  const query = vector(words(q));
  const ranked = vectors
    .map((v, i) => ({
      fact: facts[i],
      score: [...query].reduce((n, [w, x]) => n + x * (v.get(w) || 0), 0),
    }))
    .sort((a, b) => b.score - a.score);
  const name = q.toLowerCase().replace(/[^a-z0-9]/g, "");
  const exact = facts.find(
    (f) => f[5] && name.includes(f[5].name.toLowerCase().replace(/[^a-z0-9]/g, ""))
  );
  const follow =
    previous?.[5] &&
    /\b(its|it|that project|that app|how does that work|tell me more|what stack|challenges?|hardest|difficult|trade.?offs?|architecture|under the hood|what next|what.s next|improve)\b/i.test(
      q
    );
  const employer = ExperienceList.find(
    (r) => r.expanded && name.includes(r.slug.replace(/-/g, ""))
  );
  const rules = [
    [/\b(contact|email|linkedin|reach)\b/i, "contact"],
    [/\b(resume|cv|pdf)\b/i, "resume"],
    [/\b(hire|hiring|strengths|stand out)\b/i, "fit"],
    [/\b(current|currently|treasury|where does (he|yahav) work)\b/i, "current"],
    [/\b(aws|cloud|bedrock)\b/i, "cloud"],
    [/\b(who is yahav|what does (he|yahav) do|where is (he|yahav) based)\b/i, "intro"],
    [/\b(ai|projects?|llms?)\b/i, "ai"],
    [/\b(skills|tech stack|languages)\b/i, "skills"],
    [/\b(experience|career)\b/i, "work"],
    [/\b(hello|hi|hey|who is yahav|who are you|yourself)\b/i, "intro"],
  ];
  const id = rules.find(([pattern]) => pattern.test(q))?.[1];
  const fact =
    exact ||
    facts.find((f) => f[0] === employer?.slug) ||
    (follow ? facts.find((f) => f[0] === previous[0]) : null) ||
    facts.find((f) => f[0] === id) ||
    (ranked[0].score > 0.095 ? ranked[0].fact : null);
  if (
    !fact ||
    /\b(salary|phone number|home address|classified|clearance|private|password|age)\b/i.test(q)
  )
    return [
      "unknown",
      "",
      "I couldn't find that in the public portfolio. Try asking about a project, skill or role, or ask Yahav directly.",
      "Get in touch",
      "/contact",
    ];
  return fact;
}

export default function Guide({ close }) {
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const log = useRef(null);
  const [shown, setShown] = useState(null);
  const latest = messages[messages.length - 1];
  useEffect(() => {
    if (!latest || !latest.animate) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const length = latest.fact[2].length;
    const duration = Math.min(1550, Math.max(450, length * 8));
    const start = performance.now();
    function finish() {
      clearInterval(timer);
      setShown(null);
    }
    const timer = setInterval(() => {
      const elapsed = performance.now() - start - latest.pause;
      if (elapsed >= duration || motion.matches) finish();
      else if (elapsed >= 0) setShown(Math.floor((length * elapsed) / duration));
    }, 32);
    return () => clearInterval(timer);
  }, [latest]);
  useEffect(() => {
    log.current.scrollTop = log.current.scrollHeight;
  }, [messages, shown]);
  function ask(q) {
    if (!q.trim()) return;
    const animate = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seed = Math.random();
    const pause = 550 + Math.random() * 350;
    setShown(animate ? -1 : null);
    setMessages((old) => [
      ...old.slice(-11),
      {
        animate,
        pause,
        q: q.trim(),
        fact: phrase(answer(q.trim(), old[old.length - 1]?.fact), q, old, seed),
      },
    ]);
    setDraft("");
  }
  return (
    <>
      <div className="guide-head">
        <span className="spark">✦</span>
        <div>
          <h2 id="guide-heading">Ask Yahav AI</h2>
          <small>Local search · Public portfolio only</small>
        </div>
        <button aria-label="Close assistant" onClick={close}>
          ×
        </button>
      </div>
      <div className="guide-log" role="log" aria-label="Conversation" ref={log}>
        <p>
          What would you like to know about Yahav? I search his portfolio on this device and link to
          the source.
        </p>
        {messages.map(({ q, fact }, i) => (
          <div key={i}>
            <p className="asked">{q}</p>
            {i === messages.length - 1 && shown !== null ? (
              shown < 0 ? (
                <p className="guide-thinking">
                  Thinking
                  <span aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                </p>
              ) : (
                <p className="guide-typing" aria-hidden="true">
                  {fact[2].slice(0, shown)}
                </p>
              )
            ) : (
              <>
                <p>{fact[2]}</p>
                <Link onClick={close} to={fact[4]}>
                  {fact[3]} →
                </Link>
              </>
            )}
          </div>
        ))}
      </div>
      <div className="guide-chips">
        {(messages[messages.length - 1]?.fact[5]
          ? ["What stack does it use?", "How does it work?"]
          : ["What AI projects has he built?", "AWS experience", "Why hire him?"]
        ).map((q) => (
          <button key={q} onClick={() => ask(q)}>
            {q}
          </button>
        ))}
      </div>
      <form
        className="guide-input"
        onSubmit={(e) => {
          e.preventDefault();
          ask(draft);
        }}
      >
        <input
          aria-label="Ask about Yahav"
          placeholder="Ask about Yahav…"
          maxLength={300}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
        />
        <button disabled={!draft.trim()} aria-label="Send question">
          ↑
        </button>
      </form>
    </>
  );
}
