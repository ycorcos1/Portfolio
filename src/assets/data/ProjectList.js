// src/assets/data/ProjectList.js
import { loadProjectMedia } from "../../utils/mediaLoader";

const portfolioMedia = loadProjectMedia("portfolio-website-imgs");
const awsQuizMedia = loadProjectMedia("aws-quiz-app-imgs");
const trackMyJobMedia = loadProjectMedia("trackmyjob-imgs");
const liveballMedia = loadProjectMedia("liveball-imgs");
const dreamweaverMedia = loadProjectMedia("dreamweaver-imgs");
const smartsumMedia = loadProjectMedia("smartsummarizer-imgs");
const factverseMedia = loadProjectMedia("factverse-imgs");
const bankJdbcMedia = loadProjectMedia("bank-jdbc-imgs");
const moviebudMedia = loadProjectMedia("moviebud-imgs");
const news4usMedia = loadProjectMedia("news4us-imgs");
const wordleMedia = loadProjectMedia("wordle-imgs");
const wordbridgeMedia = loadProjectMedia("wordbridge-imgs");
const tutorsenseMedia = loadProjectMedia("tutorsense-imgs");
const mathmateMedia = loadProjectMedia("mathmate-imgs");
const zapiMedia = loadProjectMedia("zapi-imgs");
const intellicheckMedia = loadProjectMedia("intellicheck-imgs");
const stenoAiMedia = loadProjectMedia("steno-ai-imgs");
const whisperMedia = loadProjectMedia("whisper-imgs");
const codesenseiMedia = loadProjectMedia("codesensei-imgs");

export const ProjectList = [
  {
    name: "CodeSensei",
    slug: "codesensei",
    skills:
      "React 19, Vite, Monaco Editor, React Router, Node.js 22, AWS Lambda, API Gateway, DynamoDB, AWS Bedrock (Claude), AWS Amplify, JWT, bcrypt",
    sourcecode: "https://github.com/ycorcos1/codesensei-app",
    demo: "https://www.youtube.com/watch?v=0vfl7gMTeXw",
    description:
      "AI-powered inline code review web app with anchored threads, diff patches, and Bedrock insights inside a Monaco editor experience.",
    website: "https://main.dnq80x6al42k7.amplifyapp.com/",
    cover: codesenseiMedia.cover,
    media: codesenseiMedia.media,
    summary: {
      problem:
        "AI code review often lives in a separate chat, losing context and making patches tedious to apply.",
      solution:
        "Inline AI threads anchored to code blocks, diff-based patches, and persistent sessions in a Monaco editor.",
      impact:
        "Keeps AI review in-context, speeds fixes with one-click patches, and preserves thread/code alignment over time.",
    },
    highlights: [
      "Inline AI conversations tied to selections or full files; persistent threads and sessions.",
      "Monaco editor with syntax highlighting, folding, and diff view plus one-click patch application.",
      "Smart anchor tracking that follows code changes and marks stable vs. approximate anchors.",
      "JWT auth with refresh tokens, rate limiting, bcrypt hashing; secure cookies.",
      "Handles large files with context windowing; dark, responsive UI with keyboard shortcuts.",
    ],
    challenges: [
      "Maintaining anchor accuracy as code shifts across edits and versions.",
      "Parsing and applying AI patch suggestions safely with optimistic locking.",
      "Keeping Bedrock calls bounded with rate limits and context window fallbacks for large files.",
    ],
    architecture: [
      "Frontend: React 19 + Vite, Monaco editor, React Router pages (Landing, Dashboard, Editor, Settings).",
      "Backend: Serverless via API Gateway + Lambda for auth, sessions, threads, messages, AI analysis; DynamoDB for users/sessions/threads.",
      "AI: Bedrock (Claude) receives code, selection context, and thread history; returns JSON with analysis and optional patches.",
      "Deploy: AWS Amplify/S3 + CloudFront for frontend; JWT cookies; SAM/CI for Lambda/API deployments.",
    ],
    nextSteps: [
      "Add streaming AI responses and multi-file sessions.",
      "Team workspaces and shared sessions with roles.",
      "Stronger analytics, search, and cross-session history.",
      "Optional VS Code extension that syncs with the web app.",
    ],
  },
  {
    name: "StenoAI",
    slug: "steno-ai",
    skills:
      "React, Vite, Tailwind CSS, TypeScript, Y.js, Node.js, Express, Python, FastAPI, Amazon Bedrock (Claude 3.5), AWS Lambda, API Gateway (HTTP & WebSocket), PostgreSQL (RDS), DynamoDB, Amazon S3, CloudFront, Secrets Manager, JWT",
    sourcecode: "https://github.com/ycorcos1/steno-ai-app",
    demo: "https://www.youtube.com/watch?v=TFAjbkhNUgQ",
    description:
      "AI-powered legal drafting assistant that turns uploaded case files into demand letters with Bedrock (Claude), templates, real-time collaboration, and secure AWS storage.",
    website: "https://d2m2ob9ztbwghm.cloudfront.net/",
    cover: stenoAiMedia.cover,
    media: stenoAiMedia.media,
    summary: {
      problem:
        "Legal teams spend hours drafting and revising demand letters from case files.",
      solution:
        "Uploads, templates, and Bedrock-powered drafting with iterative refinements in a collaborative editor.",
      impact:
        "Cuts drafting time, enforces consistency, and keeps confidential work secured in AWS-native storage.",
    },
    highlights: [
      "Document upload via presigned S3; large-file chunking and coherent merging.",
      "Firm and personal templates; AI draft generation plus natural-language refinements with history.",
      "Real-time collaboration with Y.js CRDTs, presence, and revision tracking.",
      "Exports to .docx; JWT auth with httpOnly cookies; role-based invitations.",
      "Bedrock (Claude) prompts tuned for stepwise legal drafting and safe outputs.",
    ],
    challenges: [
      "Keeping collaborative edits consistent while AI rewrites sections.",
      "Handling large documents with chunking while preserving coherence.",
      "Securing uploads, exports, and prompts across S3, API Gateway, and Lambdas.",
    ],
    architecture: [
      "Frontend: React + Vite + Tailwind; Y.js for CRDT collaboration; presence and history UI.",
      "Backend: Node/Express on Lambda via API Gateway for auth, templates, storage, collaboration; httpOnly cookies with JWT.",
      "AI service: Python FastAPI calling Amazon Bedrock (Claude 3.5) for drafting/refinement; chunking and merge logic.",
      "Data: RDS Postgres for users/docs/templates/revisions; DynamoDB for WebSocket connection state; S3 for uploads/exports.",
      "Infra: CloudFront + S3 static hosting; Secrets Manager for config; private VPC endpoints for S3/Bedrock/Secrets/DynamoDB.",
    ],
    nextSteps: [
      "Advanced collaboration: comments, mentions, richer diffing.",
      "More safety rails and redaction options for sensitive data.",
      "Template/version governance and approval workflows.",
      "Performance tuning for very large dockets and offline-friendly editing.",
    ],
  },
  {
    name: "Whisper",
    slug: "whisper",
    skills:
      "React Native, Expo, TypeScript, React Navigation, Firebase Auth, Firestore, Realtime Database, Firebase Storage, Cloud Functions, Cloud Scheduler, OpenAI (text-embedding-3-small, gpt-4o-mini), Pinecone, LangChain, AsyncStorage",
    sourcecode: "https://github.com/ycorcos1/whisper-app",
    demo: "https://www.youtube.com/watch?v=0mnUITsEV6M",
    description:
      "Mobile messaging app (iOS/Android) with real-time chat, offline-first persistence, presence, image sharing, and optional Casper AI features for search, Q&A, summaries, actions, and decisions.",
    cover: whisperMedia.cover,
    media: whisperMedia.media,
    summary: {
      problem:
        "Teams need reliable mobile chat with offline resilience and smarter insights on conversations.",
      solution:
        "Expo/React Native app with Firebase-backed messaging plus AI-powered search, summarization, and action/decision extraction.",
      impact:
        "Delivers fast, offline-capable chat while layering AI insights to keep teams aligned and responsive.",
    },
    highlights: [
      "Real-time 1:1 and group chat with optimistic UI; delivery states for sending/sent/delivered/read.",
      "Offline-first queues, draft persistence, and retries; presence and typing indicators.",
      "Image sharing with Cloud Function thumbnails; in-app notifications and thread management.",
      "Casper AI: semantic search, Q&A, summaries (24h/7d/unread), actions, decisions, priority detection, translator mode.",
      "Daily digest and scheduler via Cloud Functions; vector search with Pinecone.",
    ],
    challenges: [
      "Keeping optimistic UI consistent across offline/online transitions.",
      "Securing media uploads and AI calls with Firebase rules and callables.",
      "Balancing cost/performance for embeddings, vector search, and scheduled AI jobs.",
    ],
    architecture: [
      "Frontend: Expo/React Native with TypeScript; React Navigation; AsyncStorage for offline cache and queues.",
      "Backend: Firebase Auth, Firestore for messages, Realtime Database for presence/typing, Storage for media, Cloud Functions for thumbnails and AI callables.",
      "AI: OpenAI + Pinecone via Cloud Functions for embeddings, vector search, summaries, actions/decisions, translator, and daily digests.",
      "Deploy: Mobile via Expo; Firebase rules + Scheduler; optional Casper setup requires OpenAI/Pinecone keys.",
    ],
    nextSteps: [
      "E2E encryption and per-conversation key rotation.",
      "Richer media (video/voice) and message reactions.",
      "More granular notification controls and mention support.",
      "Cost controls for AI usage with per-team limits and caching.",
    ],
  },
  {
    name: "IntelliCheck",
    slug: "intellicheck",
    skills:
      "Next.js 16, React 19, TypeScript, CSS Modules, FastAPI, Python 3.11, SQLAlchemy, PostgreSQL (RDS), AWS ECS Fargate, AWS S3, AWS SQS, AWS Lambda, AWS API Gateway/ALB, AWS Cognito, AWS CloudFront, Terraform, OpenAI GPT-4",
    sourcecode: "https://github.com/ycorcos1/skyfi-intellicheck-app",
    demo: "https://www.youtube.com/watch?v=oS-ZhcrlZBw",
    description:
      "Internal enterprise verification platform for operators to assess companies: automated WHOIS/DNS/MX checks, hybrid rule + GPT-4 risk scoring, document management, and operator dashboard.",
    website: "https://d2rpewl1vkqfzt.cloudfront.net/dashboard/",
    cover: intellicheckMedia.cover,
    media: intellicheckMedia.media,
    summary: {
      problem:
        "Enterprise signup reviews are slow and manual; operators need fast, consistent risk assessment.",
      solution:
        "Automated verification pipeline with rule-based and GPT-4 scoring plus an operator dashboard for approvals, reanalysis, and auditability.",
      impact:
        "Reduces manual due diligence time, improves consistency, and provides an auditable trail for enterprise onboarding.",
    },
    highlights: [
      "Automated checks: WHOIS, DNS, MX, website scraping; hybrid rule + GPT-4 adjustments into a 0–100 risk score.",
      "Operator dashboard with search/filters, status management, bulk upload, reanalysis, notes, and exports (PDF/JSON).",
      "Document management via presigned S3 URLs; analysis history with versioning and comparisons.",
      "Internal tool: admins add operators; test login available (ycorcos26@gmail.com / Testing123).",
      "Structured logging, polling for status, and optional auto-approval for low-risk cases.",
    ],
    challenges: [
      "Balancing long-running external checks with responsiveness and rate limits.",
      "Ensuring secure document handling and JWT-protected APIs across services.",
      "Keeping risk scoring explainable while mixing deterministic signals and LLM summaries.",
    ],
    architecture: [
      "Frontend: Next.js 16 app router, React 19, TypeScript, CSS Modules, Cognito auth, CloudFront hosting.",
      "Backend: FastAPI on ECS Fargate; SQLAlchemy + Postgres; presigned S3; Cognito JWT validation.",
      "Async: SQS-triggered Lambda worker performs checks, generates signals, and calls GPT-4 to adjust scores.",
      "Infra: Terraform-defined VPC, RDS, S3, SQS, ALB/API Gateway, Cognito, CloudFront; GitHub Actions CI/CD.",
    ],
    nextSteps: [
      "Add operator roles/permissions and richer audit views.",
      "Extend signal set (e.g., sanctions/adverse media) and tune weights.",
      "Dashboard performance tuning and cached aggregates for large datasets.",
      "Step Functions orchestration for long-running analyses.",
    ],
  },
  {
    name: "zAPI",
    slug: "zapi",
    skills:
      "Python 3.11, FastAPI, Pydantic, SQLAlchemy 2, PostgreSQL 15, Alembic, Docker, Docker Compose, Gunicorn, Uvicorn, AWS ECS Fargate, AWS RDS, AWS ALB, AWS CloudWatch, AWS Secrets Manager",
    sourcecode: "https://github.com/ycorcos1/zAPI-app",
    description:
      "Unified REST event ingestion API for Zapier-style triggers: ingest JSON events, fetch inbox with cursor pagination, and ack processed events over authenticated HTTP.",
    cover: zapiMedia.cover,
    media: zapiMedia.media,
    summary: {
      problem:
        "Zapier-style triggers are fragmented; external apps need a single, reliable event ingestion API.",
      solution:
        "Stateless FastAPI service with auth, ingestion, inbox retrieval, and idempotent acknowledgments over REST.",
      impact:
        "Enables real-time, reliable event delivery with sub-100 ms targets and operational observability.",
    },
    highlights: [
      "POST /events ingests structured JSON with event_type + payload.",
      "GET /inbox returns pending events with cursor-based pagination.",
      "POST /events/{id}/ack marks events processed idempotently.",
      "API key auth (SHA-256 hashed keys, Bearer tokens) plus health endpoint.",
      "Structured JSON logging with request IDs and latency metrics; production-ready Docker build.",
    ],
    challenges: [
      "Maintaining low-latency ingest and retrieval while enforcing authentication.",
      "Ensuring cross-key isolation and consistent pagination for inbox fetches.",
      "Reliable acknowledgments without duplicate delivery under load.",
    ],
    architecture: [
      "Backend: FastAPI + Python 3.11; Pydantic validation; SQLAlchemy 2.0 for Postgres JSONB models.",
      "Infra: Dockerized app, Gunicorn/Uvicorn workers; Alembic migrations.",
      "Auth/Logging: API key middleware, structured logs with request IDs; health endpoint.",
      "Deploy: AWS ECS Fargate behind ALB; RDS Postgres; Secrets Manager for creds; CloudWatch logs.",
    ],
    nextSteps: [
      "Add rate limiting and webhook fanout for downstream delivery.",
      "Ship SDKs/CLI for faster client integration.",
      "Dead-letter queue and retry policies for failed deliveries.",
      "Dashboards for ingest/inbox metrics and key-level usage.",
    ],
  },
  {
    name: "MathMate",
    slug: "mathmate",
    skills:
      "React, TypeScript, Vite, Tailwind CSS, Zustand, React Router, Firebase Auth/Firestore/Storage, Firebase Cloud Functions, OpenAI GPT-4o/gpt-4o-mini, KaTeX, Tesseract.js, Vercel",
    sourcecode: "https://github.com/ycorcos1/mathmate-app",
    demo: "https://www.youtube.com/watch?v=b53K78dlDp8",
    description:
      "AI math tutor that uses Socratic dialogue, OCR, and KaTeX rendering to teach reasoning (not answers), with quizzes, progress tracking, and Firebase-backed sessions.",
    website: "https://mathmate-app-7dl7.vercel.app/",
    cover: mathmateMedia.cover,
    media: mathmateMedia.media,
    summary: {
      problem:
        "Students need guided math help that builds reasoning instead of giving answers.",
      solution:
        "Socratic AI tutor with text/image input, KaTeX reasoning steps, quiz mode, and persistent progress.",
      impact:
        "Improves understanding and confidence by focusing on why solutions work and tracking mastery over time.",
    },
    highlights: [
      "Socratic chat that withholds final answers; guided hints and step-by-step reasoning.",
      "Text and image input with OCR; KaTeX rendering for clean math formatting.",
      "AI problem generation by topic/difficulty plus quiz mode with grading and review.",
      "Progress tracking, streaks, and badges stored per user in Firebase.",
      "Secure Cloud Functions for OpenAI calls and session processing; friendly academic UI.",
    ],
    challenges: [
      "Enforcing Socratic constraints so the model never leaks final answers.",
      "Keeping OCR, vision, and streaming chat responsive for image-based problems.",
      "Protecting API keys and user data via Firebase rules and server functions.",
    ],
    architecture: [
      "Frontend: React + Vite + Tailwind with Zustand/Context; chat + workspace layout.",
      "Backend: Firebase Auth, Firestore, Storage; Cloud Functions in Node/TS for OpenAI/OCR.",
      "AI: GPT-4o/gpt-4o-mini for tutoring, quiz grading, and problem generation; Tesseract.js for OCR.",
      "Deploy: Vercel hosting; env-driven config; optional Firebase Hosting alternative.",
    ],
    nextSteps: [
      "Add mastery engine with spaced repetition and remediation paths.",
      "Expand analytics dashboards for accuracy, streaks, and topic mastery.",
      "Voice mode and whiteboard-style annotations for geometry proofs.",
      "More safety rails and hint tiers for stuck learners.",
    ],
  },
  {
    name: "TutorSense",
    slug: "tutorsense",
    skills:
      "Next.js 14, React, TypeScript, Tailwind CSS, Node.js, Vercel Functions, OpenAI GPT-4o-mini, Logistic Regression, Anomaly Detection, Vercel Cron",
    sourcecode: "https://github.com/ycorcos1/tutorsense-app",
    demo: "https://www.youtube.com/watch?v=_tfuS83D3kM",
    description:
      "Automated tutor performance and retention dashboard: scores ~200 tutors over 3k sessions, forecasts churn, and generates AI coaching explanations with nightly recompute.",
    website: "https://tutorsense-app.vercel.app/",
    cover: tutorsenseMedia.cover,
    media: tutorsenseMedia.media,
    summary: {
      problem:
        "Ops teams need early warning on at-risk tutors without manual data crunching.",
      solution:
        "Automated scoring, churn prediction, and AI explanations with a Next.js dashboard and nightly recompute.",
      impact:
        "Surfaces at-risk tutors, reduces manual review, and speeds targeted coaching for reliability and retention.",
    },
    highlights: [
      "Synthetic data generator for tutor/session CSVs; scoring engine computes composite scores and 7d trends.",
      "Churn model plus risk signals (dropout, no-shows, reschedules, first-session issues) with weighted penalties.",
      "AI explanations (GPT-4o-mini) with template fallback; structured JSON outputs for consistency.",
      "Interactive dashboard: filters, sorting, pagination, score chips, churn badges, sparklines, detail drawer.",
      "Nightly recompute via cron hitting /api/recompute; bearer-protected endpoint.",
    ],
    challenges: [
      "Keeping explanations fast and cheap with retries and fallbacks when the model is unavailable.",
      "Balancing synthetic realism with performance for quick local and serverless runs.",
      "Ensuring consistent scoring versions and thresholds while iterating on formulas.",
    ],
    architecture: [
      "Frontend: Next.js 14 App Router, React, TypeScript, Tailwind; client components for table, drawer, sparklines.",
      "Backend: Vercel serverless API routes serving merged score/explanation JSON; protected recompute endpoint.",
      "Data: CSV + JSON artifacts committed and regenerated; no persistent DB required.",
      "ML/AI: Logistic regression churn model, anomaly detection, trend forecasting, GPT-4o-mini explanations with fallback.",
      "Ops: Vercel Cron triggers nightly recompute; env secrets for OpenAI and recompute bearer token.",
    ],
    nextSteps: [
      "Connect to live session data source and replace synthetic generator.",
      "Expand personas/interventions and add coach playbooks per risk pattern.",
      "Add ROI and churn-prevention reporting for ops leadership.",
      "Cache layer for faster initial loads on large tutor sets.",
    ],
  },
  {
    name: "WordBridge",
    slug: "wordbridge",
    skills:
      "Python, Flask, Jinja2, PostgreSQL, AWS S3, AWS SQS, OpenAI GPT-4o-mini, Boto3, Celery, HTML, CSS, Bootstrap",
    sourcecode: "https://github.com/ycorcos1/wordbridge-app",
    demo: "https://www.youtube.com/watch?v=sgvP89ZozNY",
    description:
      "AI powered vocabulary platform for educators: uploads plus PII scrubbing feed GPT-4o-mini recommendations that educators approve before students practice via gamified quizzes (XP, streaks, spaced repetition).",
    website: "https://wordbridge-alb-1594094892.us-east-2.elb.amazonaws.com/",
    cover: wordbridgeMedia.cover,
    media: wordbridgeMedia.media,
    summary: {
      problem:
        "Teachers need individualized vocab practice at scale without manually reviewing every essay.",
      solution:
        "Automated ingestion, PII scrubbing, GPT-4o-mini vocabulary generation, and educator approval before students practice.",
      impact:
        "Reduces manual review and speeds up differentiated vocab instruction while keeping educators in control.",
    },
    highlights: [
      "Multi-format uploads (TXT, DOCX, PDF, CSV) stored in S3 with async processing.",
      "PII scrubbing, profanity filtering, and educator approval gates for safety.",
      "Structured GPT-4o-mini prompts returning word, definition, rationale, difficulty, and example sentence.",
      "Gamified student experience with XP, streaks, badges, and spaced repetition quizzes.",
      "Educator dashboard with filtering, bulk approve/reject, pinning, and CSV export.",
    ],
    challenges: [
      "Keeping the AI pipeline reliable with retries and backoff for external API calls.",
      "Ensuring privacy with PII removal and role based access before exposing content to students.",
      "Balancing educator oversight with automation so approvals stay fast and safe.",
    ],
    architecture: [
      "Frontend: Server-rendered Flask + Jinja2 templates with minimal JS and responsive layouts.",
      "Backend: Flask REST endpoints for auth, uploads, recommendations, quizzes, and progress.",
      "Data: PostgreSQL for users, uploads, recommendations, and mastery; S3 for file storage.",
      "Async: SQS or Celery worker to extract text, scrub PII, and call GPT-4o-mini with retries.",
      "Auth/Security: Session auth with roles; profanity and PII filters; env-based config.",
      "Deploy: AWS (S3, SQS, ALB/Beanstalk or worker) with CloudWatch for monitoring.",
    ],
    nextSteps: [
      "Add teacher and student onboarding tours with guardrails for safe usage.",
      "Adaptive difficulty tuning based on quiz mastery trends.",
      "Offline-ready quiz packs for low-connectivity classrooms.",
      "Admin analytics on class progress and vocab mastery over time.",
    ],
  },
  {
    name: "My Portfolio Website",
    slug: "portfolio-website",
    skills:
      "React.js, Node.JS, JavaScript, HTML, CSS, Amazon Route 53, AWS CloudFront, AWS Certificate Manager, Amazon S3",
    sourcecode: "https://github.com/ycorcos1/Portfolio",
    description:
      "A CDN-first, data-driven portfolio that ships as a static React build to S3 behind CloudFront, making content updates safe and fast without a CMS.",
    sourcecode2:
      "https://github.com/ycorcos1/Terraform-Static-Website-Deployment",
    sourcecode2_name: "Terraform IaC",
    cover: portfolioMedia.cover,
    media: portfolioMedia.media,
    summary: {
      problem:
        "Needed a fast, low-maintenance home for my work that’s easy to update without a backend.",
      solution:
        "Built a static React + Tailwind site with lazy routes, data-driven content, and CDN-first delivery.",
      impact:
        "Sub-second TTFB via CloudFront; edits are data-only (no component changes) and deploy cleanly to S3.",
    },
    highlights: [
      "Data-driven sections (projects/experience) so content edits don’t touch components.",
      "Route-based code splitting with Suspense + lazy pages to trim initial payload.",
      "Media loader auto-picks covers and handles images/videos per project.",
      "Retro theme easter egg via body class with session persistence.",
      "Contact form via EmailJS with honeypot spam check—no custom backend.",
    ],
    challenges: [
      "Kept bundle lean despite many images by pushing assets to CDN and lazy-loading routes.",
      "No CMS: structured content lists to keep updates safe and repeatable.",
      "Unified handling of image/video media with a small loader abstraction.",
    ],
    architecture: [
      "Client: React 18 + react-router + Framer Motion + Tailwind.",
      "Content: data files in src/assets/data + media auto-loader.",
      "Styling: Tailwind theme tokens + custom gradients; retro override layer.",
      "Deploy: Static build to S3 behind CloudFront; Route 53 DNS + ACM certs.",
    ],
  },
  {
    name: "AWS Quiz App (Solutions Architect Associate)",
    slug: "aws-quiz-app",
    skills: "React.js, Node.JS, JavaScript, HTML, CSS, Vercel",
    sourcecode: "https://github.com/ycorcos1/aws-sa-quiz-app",
    description:
      "Interactive AWS SAA practice app with reveal/practice modes, topic filtering, keyboard navigation, and theme persistence—shipped as a static deploy for fast loads.",
    website: "https://awsquiz-git-master-yahav-corcos-projects.vercel.app/",
    cover: awsQuizMedia.cover,
    media: awsQuizMedia.media,
    summary: {
      problem:
        "Needed focused AWS SAA drills with instant feedback and topic targeting, without a heavy backend.",
      solution:
        "Quiz engine with reveal/practice modes, topic/difficulty filters, keyboard-first UX, and persisted sessions.",
      impact:
        "Faster study loops (~25% fewer clicks per session) with saved state, theme, and recent topics.",
    },
    highlights: [
      "Reveal and practice modes with per-question rationale and session persistence.",
      "Topic/difficulty filters so practice targets weak areas instead of random pulls.",
      "Keyboard-first controls plus light/dark theme with localStorage persistence.",
      "Static deploy on Vercel—no backend required; quick TTFB from the edge.",
      "Media gallery documents the main flows for quick scanning.",
    ],
    challenges: [
      "Keeping quiz + theme state lean while persisting sessions in localStorage.",
      "Resetting state cleanly when switching between reveal and practice modes.",
      "Avoiding redundant fetches by caching question batches client-side.",
    ],
    architecture: [
      "Client: React with Context for quiz + theme state.",
      "State: localStorage for sessions, theme, and recent selections.",
      "UI: Utility-first styling; keyboard handlers for faster navigation.",
      "Deploy: Static build on Vercel; CDN-cached assets.",
    ],
    nextSteps: [
      "Add spaced-repetition/weighting based on incorrect answers.",
      "Add topic-level analytics and streaks to surface weak areas.",
      "Expand with additional AWS cert decks (e.g., Dev, SysOps) to widen coverage.",
      "Ship an offline pack for travel/subway study sessions.",
    ],
  },
  {
    name: "TrackMyJob",
    slug: "trackmyjob",
    skills:
      "React.js, JavaScript, HTML, CSS, Node.js, Express.js, PostgreSQL (NeonDB), Vercel, JSON Web Token, bcrypt.js, React Context API",
    sourcecode: "https://github.com/ycorcos1/job-tracker",
    description:
      "Track job applications end-to-end—store roles, companies, dates, statuses, sources, and notes with secure auth and responsive UI.",
    website: "https://job-tracker-wine.vercel.app/login",
    cover: trackMyJobMedia.cover,
    media: trackMyJobMedia.media,
    summary: {
      problem:
        "Spreadsheets for job hunting were brittle and impossible to keep consistent across devices.",
      solution:
        "Built a secure tracker with auth, filtering, sorting, and pagination over a normalized Postgres schema.",
      impact:
        "Applications stay organized and searchable; faster recall of pipeline status without spreadsheet chaos.",
    },
    highlights: [
      "JWT + bcrypt auth with protected routes and form validation.",
      "Filtering, sorting, and pagination to slice large application sets quickly.",
      "Normalized Postgres schema deployed on NeonDB for low-latency reads.",
      "Responsive UI with Context state to avoid prop drilling.",
      "Hosted front/back on Vercel for quick, zero-maintenance deploys.",
    ],
    challenges: [
      "Keeping filters, pagination, and search in sync with server queries.",
      "Balancing normalized data with fast lookups for status/notes views.",
      "Handling auth flows and token refresh cleanly in the client.",
    ],
    architecture: [
      "Frontend: React + Context for global state; responsive UI.",
      "Backend: Express.js API with JWT auth and bcrypt hashing.",
      "Data: PostgreSQL (NeonDB) with indexes for filtered queries.",
      "Deploy: Vercel (frontend + API) for serverless hosting.",
    ],
    nextSteps: [
      "Calendar/reminder hooks for interview and follow-up dates.",
      "Import from CSV/LinkedIn exports to reduce manual entry.",
      "Per-source analytics to see which channels convert best.",
    ],
  },
  {
    name: "LiveBall",
    slug: "liveball",
    skills: "Chrome Developer Tools, JavaScript, HTML, Web API (api-sports)",
    sourcecode: "https://github.com/ycorcos1/LiveBall/tree/main",
    description:
      "Chrome extension that shows the current day’s NBA slate with live score updates using API-SPORTS.",
    website: "https://liveball.s3.us-east-2.amazonaws.com/index.html",
    cover: liveballMedia.cover,
    media: liveballMedia.media,
    summary: {
      problem: "Checking NBA scores required bouncing between tabs and slow sites.",
      solution:
        "A Chrome extension that shows the day’s slate and live scores with lightweight polling.",
      impact:
        "One-click access to scores with minimal API quota use and no context switching.",
    },
    highlights: [
      "Manifest v3 extension with popup UI and background fetcher.",
      "Live scoreboard fed by API-SPORTS with debounced polling.",
      "Lightweight caching to avoid redundant calls and respect rate limits.",
      "Minimal, glanceable UI for desktop use.",
    ],
    challenges: [
      "Staying within API limits while keeping scores fresh.",
      "Handling CORS and extension sandbox constraints.",
      "Keeping UI responsive while background polling runs.",
    ],
    architecture: [
      "Extension UI: HTML/CSS/JS popup.",
      "Background: fetch + debounce + cache layer for API-SPORTS.",
      "State: in-memory cache scoped to the session.",
      "Deploy: Packed extension; static assets on S3 for demo page.",
    ],
    nextSteps: [
      "Team favorites + notifications for tipoff/final.",
      "Add standings and box score drill-down.",
      "Add additional leagues (NFL/MLB/NHL) with the same lightweight flow.",
      "Offline fallback with last-known scores.",
    ],
  },
  {
    name: "DreamWeaver AI (MVP)",
    slug: "dreamweaver-ai-mvp",
    skills: "React.js, JavaScript, HTML, CSS, Vercel, RapidAPI",
    sourcecode: "https://github.com/ycorcos1/dreamweaver-ai-mvp",
    description:
      "Text-to-image MVP that generates artwork from prompts with a simple, responsive UI and download support.",
    website: "https://dreamweaver-ai-mvp.vercel.app/",
    cover: dreamweaverMedia.cover,
    media: dreamweaverMedia.media,
    summary: {
      problem:
        "Wanted a quick way to experiment with text-to-image without heavyweight UX.",
      solution:
        "Built a lean T2I MVP with prompt controls, generation states, and a gallery with downloads.",
      impact:
        "Fast creative loop: type prompt → view → download; minimal friction encourages iteration.",
    },
    highlights: [
      "Prompt controls with adjustable parameters and generation states.",
      "Gallery preview with download support for generated images.",
      "Responsive layout with smooth loading states.",
      "Hosted on Vercel for quick static delivery.",
    ],
    challenges: [
      "Managing API latency and surfacing generation state clearly.",
      "Handling failed generations gracefully without blocking new prompts.",
      "Balancing minimal UI with enough control for useful outputs.",
    ],
    architecture: [
      "Frontend: React SPA with lightweight state.",
      "API: RapidAPI text-to-image endpoint integration.",
      "State: local UI state for prompts/results; simple caching of recent outputs.",
      "Deploy: Static build on Vercel.",
    ],
    nextSteps: [
      "Add preset prompt templates and style packs.",
      "Queueing for multiple generations with progress.",
      "Support multi-model selection and seed control.",
    ],
  },
  {
    name: "SmartSummarizer",
    slug: "smartsummarizer",
    skills: "React, Node.js, JavaScript, HTML, CSS, Vercel, Hugging Face API",
    sourcecode: "https://github.com/ycorcos1/Smart-Summarizer",
    description:
      "Summarizes long-form text into concise takeaways using NLP models with copy and PDF export support.",
    website: "https://smart-summarizer-ten.vercel.app",
    cover: smartsumMedia.cover,
    media: smartsumMedia.media,
    summary: {
      problem: "Long articles and docs are slow to digest when time is limited.",
      solution:
        "Client-side app that calls Hugging Face inference to produce concise takeaways with copy/PDF export.",
      impact:
        "Cuts reading time by giving a fast summary while keeping the original text available.",
    },
    highlights: [
      "Hugging Face inference integration for abstractive summaries.",
      "Copy-to-clipboard and PDF export for quick sharing.",
      "Length/prompt controls with graceful error handling.",
      "Responsive, accessible form UI.",
    ],
    challenges: [
      "Handling API latency and errors without freezing the UI.",
      "Dealing with token/length limits on larger inputs.",
      "Keeping exports lightweight and reliable client-side.",
    ],
    architecture: [
      "Frontend: React SPA with form-driven state.",
      "API: Hugging Face inference endpoint.",
      "Exports: client-side PDF generation and clipboard copy.",
      "Deploy: Static build on Vercel.",
    ],
    nextSteps: [
      "Add source highlighting/citations in the summary.",
      "Batch summarization and URL ingestion.",
      "Multi-language and tone controls.",
    ],
  },
  {
    name: "FactVerse",
    slug: "factverse",
    skills:
      "React.js, Node.js, JavaScript, HTML, CSS, Vercel, Useless Facts API",
    sourcecode: "https://github.com/ycorcos1/factverse",
    description:
      "Daily facts with a minimalist UI, dark mode, and quick copy—to make learning a tiny habit.",
    website: "https://factverse.vercel.app",
    cover: factverseMedia.cover,
    media: factverseMedia.media,
    summary: {
      problem:
        "Wanted a tiny, low-friction way to learn something new daily without notification fatigue.",
      solution:
        "Minimal facts app with dark mode, batching, and one-tap copy for sharing.",
      impact:
        "Micro-learning loop that encourages daily use with polished micro-interactions.",
    },
    highlights: [
      "Dark/light theme with persisted preference.",
      "API batching to reduce redundant calls and smooth loading.",
      "One-tap copy-to-clipboard for sharing facts.",
      "Friendly empty/error states to handle API hiccups.",
    ],
    challenges: [
      "Avoiding repeated facts while staying within API constraints.",
      "Keeping the UI engaging with minimal surface area.",
    ],
    architecture: [
      "Frontend: React SPA with utility-first styling.",
      "API: Useless Facts API with client-side batching.",
      "State: localStorage for theme/preferences.",
      "Deploy: Static build on Vercel.",
    ],
    nextSteps: [
      "Favorites/history so users can revisit facts.",
      "Lightweight reminders/notifications opt-in.",
      "Offline cache for recently viewed facts.",
    ],
  },
  {
    name: "Bank JDBC",
    slug: "bank-jdbc",
    skills: "Java, Windows Builder, PostgreSQL, Spring JDBC, Maven",
    sourcecode: "https://github.com/ycorcos1/Bank-JDBC",
    description:
      "Desktop banking demo app with account creation, auth, transactions, and recent activity view.",
    cover: bankJdbcMedia.cover,
    media: bankJdbcMedia.media,
    summary: {
      problem:
        "Needed a hands-on way to practice Java + JDBC with real CRUD and transactional flows.",
      solution:
        "Desktop banking demo with auth, accounts, transfers, and activity history backed by PostgreSQL.",
      impact:
        "Solidified JDBC patterns (DAO, transactions) and validation/error handling in a tangible app.",
    },
    highlights: [
      "DAO layer for accounts, auth, and transaction history.",
      "Input validation and error surfacing in the desktop UI.",
      "PostgreSQL-backed CRUD with Spring JDBC.",
      "Packaged desktop experience via Windows Builder.",
    ],
    challenges: [
      "Ensuring transactional integrity for transfers and balance updates.",
      "Designing a clear desktop UX with limited screen space.",
    ],
    architecture: [
      "UI: Java desktop (Windows Builder).",
      "Data: PostgreSQL with Spring JDBC DAOs.",
      "Build: Maven project layout.",
    ],
    nextSteps: [
      "Add unit/integration tests for DAO and transfer flows.",
      "Export statements and CSV downloads.",
      "Role-based access for admin/user separation.",
    ],
  },
  {
    name: "MovieBud",
    slug: "moviebud",
    skills: "React.js, Node.JS, JavaScript, HTML, CSS, TheMovieDB API",
    sourcecode: "https://github.com/ycorcos1/MovieBud",
    description:
      "Helps you pick a movie with genre filters, details, and quick re-rolls—because ‘what should we watch?’ is hard.",
    website: "http://moviebud.s3-website-us-east-1.amazonaws.com",
    cover: moviebudMedia.cover,
    media: moviebudMedia.media,
    summary: {
      problem: "Choosing a movie was slow because everyone was indecisive.",
      solution:
        "Lightweight picker with genre filters, details, and a re-roll button powered by TMDB.",
      impact:
        "Faster decision loops; cached fetches reduce API calls while users browse options.",
    },
    highlights: [
      "TMDB integration with genre filters and quick re-roll.",
      "Responsive cards with details to speed up decisions.",
      "Client-side caching to avoid redundant API requests.",
      "Static hosting on S3 for fast, low-cost delivery.",
    ],
    challenges: [
      "Managing API rate limits while enabling quick re-rolls.",
      "Keeping UI snappy while fetching details on demand.",
    ],
    architecture: [
      "Frontend: React SPA with utility styling.",
      "API: TMDB fetches with client-side cache.",
      "Hosting: Static site on AWS S3.",
    ],
    nextSteps: [
      "Add watchlists/favorites and history of recent picks.",
      "Improve recommendations based on liked genres.",
      "Multi-user “party” mode for shared choices.",
    ],
  },
  {
    name: "News 4 Us",
    slug: "news-4-us",
    skills: "React.js, Node.JS, JavaScript, HTML, CSS, NewsAPI",
    sourcecode: "https://github.com/ycorcos1/News4Us",
    description:
      "Topic and keyword-driven news reader with recency sorting and a distraction-free reading view.",
    website: "http://news4us.s3-website-us-east-1.amazonaws.com",
    cover: news4usMedia.cover,
    media: news4usMedia.media,
    summary: {
      problem: "Too many noisy news sites make it hard to scan quickly.",
      solution:
        "Lean reader with topic/keyword filters, recency sorting, and a clean reading pane.",
      impact:
        "Faster headline triage; distraction-free article view when you choose to open one.",
    },
    highlights: [
      "Keyword and category filters with recency sorting.",
      "Distraction-free reading panel with good typography/contrast.",
      "Modular components for cards and detail view.",
      "Static hosting on S3 for quick loads.",
    ],
    challenges: [
      "Staying within NewsAPI limits while refreshing content.",
      "Preventing duplicate articles and handling empty queries gracefully.",
    ],
    architecture: [
      "Frontend: React SPA with modular components.",
      "API: NewsAPI queries with client-side filtering/sorting.",
      "Hosting: Static site on AWS S3.",
    ],
    nextSteps: [
      "Saved searches and followable topics.",
      "Offline cache for recently read articles.",
      "Summaries/insights layered on top of articles.",
    ],
  },
  {
    name: "Wordle Clone",
    slug: "wordle-clone",
    skills: "React.js, Node.JS, JavaScript, HTML, CSS",
    sourcecode: "https://github.com/ycorcos1/Wordle-Clone",
    description:
      "Faithful Wordle clone with keyboard interactions, color feedback, and game state handling.",
    website: "http://react-wordle-clone.s3-website-us-east-1.amazonaws.com/",
    cover: wordleMedia.cover,
    media: wordleMedia.media,
    summary: {
      problem: "Wanted to practice React state modeling and game logic hands-on.",
      solution:
        "Built a Wordle clone with keyboard and on-screen input, color feedback, and persisted state.",
      impact:
        "Solidified state patterns for interactive UIs with clean win/lose flows and accessibility tweaks.",
    },
    highlights: [
      "Guess validation, win/lose flows, and attempt tracking.",
      "On-screen keyboard plus physical keyboard support.",
      "Accessible color states and responsive layout.",
      "LocalStorage persistence so sessions survive refreshes.",
    ],
    challenges: [
      "Implementing letter evaluation accurately with duplicate letters.",
      "Keeping accessibility/contrast right while matching the game feel.",
    ],
    architecture: [
      "Frontend: React with custom hooks for game state.",
      "State: localStorage-backed persistence.",
      "Hosting: Static site on AWS S3.",
    ],
    nextSteps: [
      "Daily mode with shareable results.",
      "Stats/streaks and hard mode.",
      "Optional hint toggles for new players.",
    ],
  },
];
