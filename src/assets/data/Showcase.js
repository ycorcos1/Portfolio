// Keep homepage content lightweight. ProjectList also collects the full gallery.
export const featured = [
  {
    slug: "codesensei",
    name: "CodeSensei",
    area: "Developer tools",
    title: "Code review inside the editor",
    intro:
      "Ask about a block of code, compare a suggested patch and apply it in place. The conversation stays anchored as the file changes.",
    tools: ["Monaco", "AWS Bedrock", "Lambda"],
    flow: [
      ["Monaco", "A selection and its conversation provide context for the review."],
      ["Lambda", "The API checks the request and assembles the context for Claude."],
      [
        "Bedrock",
        "Claude returns feedback and an optional patch. The developer decides what to apply.",
      ],
    ],
  },
  {
    slug: "steno-ai",
    name: "StenoAI",
    area: "Legal technology",
    title: "From case files to a first draft",
    intro:
      "Turn case documents into a demand letter using a firm’s own templates. Collaborators can refine the draft together and export it to Word.",
    tools: ["FastAPI", "AWS Bedrock", "Y.js"],
    flow: [
      ["S3", "Case documents are uploaded using presigned URLs."],
      ["Bedrock", "The drafting service combines the selected template and extracted text."],
      [
        "Y.js",
        "Collaborators work on the same document with shared presence and revision history.",
      ],
    ],
  },
  {
    slug: "intellicheck",
    name: "IntelliCheck",
    area: "Enterprise software",
    title: "Company verification in one view",
    intro:
      "Bring registration data, domain checks and documents into one review queue. Operators can investigate the evidence behind each flag before making a decision.",
    tools: ["Next.js", "TypeScript", "AWS"],
    flow: [
      ["Intake", "An operator opens a company registration and its supporting documents."],
      [
        "Analysis",
        "Domain records and rules are combined with model analysis to surface inconsistencies.",
      ],
      ["Review", "The operator can request evidence or record a decision, leaving an audit trail."],
    ],
  },
];

export const categories = {
  AI: [
    "codesensei",
    "steno-ai",
    "intellicheck",
    "whisper",
    "mathmate",
    "tutorsense",
    "wordbridge",
    "dreamweaver-ai-mvp",
    "smartsummarizer",
  ],
  "Full stack": [
    "codesensei",
    "steno-ai",
    "intellicheck",
    "mathmate",
    "wordbridge",
    "tutorsense",
    "trackmyjob",
    "moviebud",
    "news-4-us",
    "factverse",
  ],
  Mobile: ["whisper"],
  Backend: ["zapi", "intellicheck", "steno-ai", "codesensei", "bank-jdbc"],
  Cloud: [
    "portfolio-website",
    "codesensei",
    "steno-ai",
    "intellicheck",
    "aws-quiz-app",
    "liveball",
  ],
  Archive: ["bank-jdbc", "wordle-clone", "news-4-us", "moviebud"],
};
