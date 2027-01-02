import { ExperienceList } from "../assets/data/ExperienceList";
import { email } from "../utils/publication";

const role = ExperienceList[0];
const replies = {
  hello: [
    "Hey! What would you like to know about Yahav?",
    "Hi! Want to explore Yahav’s projects or hear about his background?",
    "Hey there! I can help you find your way around Yahav’s work. Where should we start?",
  ],
  thanks: [
    "You’re welcome!",
    "Anytime. Let me know if you want to dig into a project.",
    "Happy to help!",
  ],
  intro: [
    "Yahav’s an AI engineer and software developer based in New York City. He likes building tools that take repetitive work off people’s plates.",
    "Yahav builds software in New York City. His work spans the whole app, from the interface you click through to the AI running behind it.",
    "He’s a New York City software developer and AI engineer. For a feel for his work, take a look at how he brings AI into everyday tasks like reviewing code.",
  ],
  cloud: [
    "StenoAI is a good example. It keeps case files in S3 and uses Amazon Bedrock to draft a letter from them. Yahav also used Lambda to handle code reviews in CodeSensei.",
    "One place you can see his AWS work is CodeSensei. Lambda pulls together the code and discussion, then Claude on Amazon Bedrock suggests changes. StenoAI uses Bedrock for legal drafting.",
    "Even this portfolio runs on AWS, with S3 behind CloudFront. For a more involved example, check out StenoAI. It uses S3 for documents and Amazon Bedrock to turn case files into draft letters.",
  ],
  fit: [
    "I’d point to his work at Perpetual. He connected 80–100 automated tests to Azure DevOps and brought regression testing down from hours to minutes. That’s a concrete example of how he saves a team time.",
    "He’s worked on both building software and checking that it works. At Perpetual, he automated regression testing. At Gauntlet AI, he built tools for code review, legal drafting and company verification.",
    "If you’re hiring for an AI product, look at CodeSensei. Yahav worked on the editor, the AWS backend and the model integration, right down to keeping comments attached as the code changes.",
  ],
  ai: [
    "I’d start with CodeSensei. It reviews code inside the editor and suggests patches. He also built StenoAI for legal drafting and IntelliCheck for company verification.",
    "StenoAI turns case files into draft letters. CodeSensei brings a similar idea to software development by suggesting edits right where the code lives. IntelliCheck helps reviewers check companies.",
    "Three projects stand out. IntelliCheck helps people investigate company registrations, StenoAI drafts legal letters, and CodeSensei lets developers review suggested fixes in their editor.",
  ],
  skills: [
    "He works with React and TypeScript on the front end, Python and Node.js on the back end, and tools like Bedrock and OpenAI for AI features.",
    "For AI work, he’s used Claude through Amazon Bedrock, OpenAI and LangChain. His full-stack work includes React, FastAPI and PostgreSQL.",
    "His stack depends on the project. CodeSensei, for example, brings together React, Node.js, AWS Lambda, DynamoDB and Claude.",
  ],
  work: [
    "Yahav’s background includes full-stack development at PS Medical Systems, engineering and project management at Perpetual, and a fellowship at Gauntlet AI.",
    "Before his current role, Yahav built AI applications at Gauntlet AI. Earlier, he worked on software and project delivery at Perpetual and web applications at PS Medical Systems.",
    "He’s worked across web development, testing and AI. Perpetual is a good example of the testing side, while his Gauntlet AI projects show what he’s built with language models.",
  ],
  current: [
    `Yahav joined the ${role.company} in March 2026 as an ${role.title}.`,
    `He’s an ${role.title} at the ${role.company}. He started in March 2026.`,
    `Since March 2026, Yahav has worked at the ${role.company} as an ${role.title}.`,
  ],
  school: [
    "Yahav studied computer science at Queens College, CUNY. He graduated in 2023.",
    "He graduated from Queens College in 2023 with a degree in computer science.",
    "He went to Queens College, part of CUNY, and finished his computer science degree in 2023.",
  ],
  resume: [
    "You can read his résumé here or save a one-page PDF.",
    "Here’s his résumé. The download button at the top gets you the PDF.",
    "I’ve linked the web version below. There’s also a printable PDF on that page.",
  ],
  contact: [
    `You can reach Yahav at ${email}. LinkedIn works too.`,
    `His email is ${email}. You’ll find a copy button on the contact page.`,
    `If you’d like to get in touch, email ${email} or use the LinkedIn link below.`,
  ],
  test: [
    "At Perpetual, Yahav connected 80–100 Testim tests to Azure DevOps. Regression testing went from hours to minutes.",
    "The biggest difference was time. At FS Investments, a regression run that took hours came down to minutes after he integrated automated tests into Azure DevOps.",
  ],
  unknown: [
    "I couldn’t find that in Yahav’s portfolio. You can ask him directly, or try a question about his work.",
    "I don’t have enough information to answer that. I can help with his projects, skills or experience.",
    "That’s one for Yahav. I only have the details he’s shared here. I’ve linked his contact page below.",
  ],
  codesensei: [
    "CodeSensei lets you select a piece of code, ask for a review and see a suggested fix right in the editor.",
    "Imagine a code review where the comments stay attached as you edit. That’s the idea behind CodeSensei. You can also review AI suggestions as patches.",
    "It’s a code review tool Yahav built around the Monaco editor. Claude looks at the selected code and the conversation, then suggests changes you can inspect.",
  ],
  "steno-ai": [
    "StenoAI helps legal teams turn case files into a first draft of a demand letter. They can then edit it together.",
    "With StenoAI, a team picks a template and uploads case files. Claude drafts the letter, and people review it in a shared editor.",
    "Yahav built StenoAI to give legal teams a starting point for demand letters. It combines document storage, AI drafting and collaborative editing.",
  ],
  intellicheck: [
    "IntelliCheck helps a reviewer decide which company registrations need a closer look. It combines domain checks with AI analysis.",
    "With IntelliCheck, reviewers can inspect company documents and domain records alongside a risk score. It uses rules and GPT-4 to flag concerns.",
    "Yahav built IntelliCheck to bring company verification into one dashboard. It checks domain and email records and helps reviewers investigate flags.",
  ],
};

const walkthroughs = {
  codesensei: [
    "Say you highlight a function that looks wrong. CodeSensei sends the selection and discussion to Claude, then shows a suggested patch you can review in the editor.",
    "One tricky part is what happens after someone edits the file. CodeSensei tracks the selected code so a comment can stay with it even if the line numbers change.",
    "It gives Claude more than the selected lines. The review thread goes along too, so earlier comments can inform the next suggestion.",
  ],
  "steno-ai": [
    "A legal team starts with a template and uploads the case files. Claude drafts the letter, then multiple people can work on the same draft at once.",
    "For a long case file, StenoAI breaks the material into smaller pieces and brings the results back together. That lets the team work with a single draft.",
    "The team can keep editing while the AI helps revise a section. StenoAI uses Y.js to keep those edits in sync and saves revisions in Postgres.",
  ],
  intellicheck: [
    "A reviewer can see whether a company’s domain and email records check out. IntelliCheck combines those findings with a model’s assessment and shows the evidence behind the score.",
    "Some verification checks take a while. IntelliCheck queues them in the background so a reviewer can keep using the dashboard while the results come in.",
    "The rules check things like domain registration and email records. GPT-4 then helps adjust the risk score, and a person can look into anything that seems off.",
  ],
};

const stacks = {
  codesensei: [
    "CodeSensei pairs a React front end with Monaco, the code editor. Lambda handles the backend, and Claude runs through Amazon Bedrock.",
    "Yahav built the editor with React and Monaco. On AWS, he used DynamoDB for review threads, Lambda for requests and Bedrock for the AI suggestions.",
    "The editor is Monaco inside a React app. There’s a Node.js backend on Lambda, with DynamoDB for storage and Claude for reviews.",
  ],
  "steno-ai": [
    "StenoAI uses React and Y.js so people can edit together. A Python service calls Claude through Bedrock to help draft the letter.",
    "The drafting side uses Python, FastAPI and Amazon Bedrock. The shared editor runs on React and Y.js, and uploaded files live in S3.",
    "Yahav used React and TypeScript for the interface, Node.js on Lambda for the app backend and Python for the AI service. Postgres keeps track of revisions.",
  ],
  intellicheck: [
    "IntelliCheck uses Next.js and TypeScript for the dashboard. A Python API talks to Postgres, while Lambda handles verification checks in the background.",
    "Yahav used FastAPI on AWS Fargate, Postgres for storage and Next.js for the interface. GPT-4 helps assess the results of the checks.",
    "The dashboard runs on React and Next.js. Behind it, SQS queues up work for Lambda, and GPT-4 helps refine the risk score.",
  ],
};

function options([id, , text, , , project], question) {
  if (project) {
    const { name, skills, challenges, architecture, nextSteps } = project;
    if (/tech|stack|tools|languages|built with|what .*use/i.test(question)) {
      if (stacks[id]) return stacks[id];
      return [
        `For ${name}, Yahav used ${skills}.`,
        `Here’s the stack behind ${name}: ${skills}.`,
        `${name} uses ${skills}.`,
      ];
    }
    if (/challenge|trade.?off|hardest|difficult/i.test(question) && challenges?.length)
      return challenges.map(
        (x) => `One challenge for ${name} was ${x.charAt(0).toLowerCase() + x.slice(1)}`
      );
    if (/next|improve/i.test(question) && nextSteps?.length)
      return nextSteps.map((x) => `One idea for ${name} is still on the drawing board: ${x}`);
    if (
      /architecture|how .*work|under the hood|tell me more|what else|^(go on|another example|more)[!.? ]*$/i.test(
        question
      ) &&
      architecture?.length
    )
      return (
        walkthroughs[id] || architecture.map((x) => `Here’s one part of how ${name} works. ${x}`)
      );
    if (!replies[id])
      return [
        text,
        `Here’s the idea behind ${name}. ${text}`,
        `Yahav describes ${name} this way: ${text}`,
      ];
  }
  const job = ExperienceList.find((r) => r.slug === id);
  if (job) return job.highlights.map((x) => `From his time at ${job.company}: ${x}`);
  return replies[id] || [text];
}

// Prefer unseen responses, then reuse the least recently shown one.
export function phrase(fact, question, history, seed) {
  const choices = options(fact, question);
  const recent = history.map((m) => m.fact[2]).reverse();
  const fresh = choices.filter((x) => !recent.includes(x));
  const reply = fresh.length
    ? fresh[Math.floor(seed * fresh.length)]
    : choices.reduce((a, b) => (recent.indexOf(a) > recent.indexOf(b) ? a : b));
  return [...fact.slice(0, 2), reply, ...fact.slice(3)];
}
