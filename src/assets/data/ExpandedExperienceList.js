// src/assets/data/ExpandedExperienceList.js
export const ExpandedExperienceList = {
  "gauntlet-ai": {
    company: "Gauntlet AI",
    title: "Fellow",
    dates: "Started Oct 2025 · 10 weeks",
    location: "Austin, TX · On-site",
    external: {
      website: "https://gauntletai.com",
      repo: null,
    },
    summary:
      "Built and shipped multiple AI-first products in an intensive 10-week program, using a structured PRD → task list → agent execution workflow. Focused on end-to-end delivery across frontend, backend, AI orchestration, and cloud infra with production guardrails.",
    sections: [
      {
        heading: "Key Work",
        bullets: [
          "Delivered AI-powered apps like CodeSensei (inline AI code review), IntelliCheck (enterprise verification), and StenoAI (legal drafting) with secure, multi-env deployments.",
          "Implemented AI integration patterns: Claude/Bedrock and OpenAI with chunking, retries, streaming/polling fallbacks, and JSON-safe responses.",
          "Built collaborative and data-heavy UIs (anchored threads, dashboards, real-time editors) with optimistic state, pagination, and large-file handling.",
        ],
      },
      {
        heading: "Architecture & Platform",
        bullets: [
          "Deployed across AWS primitives: API Gateway/ALB, Lambda/ECS, S3 + CloudFront, RDS/Postgres, DynamoDB, SQS, Cognito/JWT, Secrets Manager; instrumented structured logging and health checks.",
          "Set up cron/nightly recompute and worker pipelines (SQS/Lambda) to keep analytics fresh and costs predictable.",
          "Defined IaC- and CI-friendly patterns (SAM/Terraform-ready layouts, env-driven configs) for repeatable multi-environment releases.",
        ],
      },
      {
        heading: "Product & Safety",
        bullets: [
          "AuthN/AuthZ and RBAC for internal tools; presigned URLs for uploads; audit-friendly logs; rate limits and cost controls for AI calls.",
          "Prompt/response guardrails to keep AI outputs structured (patches, summaries, risk reasons) and resilient to malformed responses.",
          "Designed UX flows for operators and end users: clear status, retries, background jobs with polling, and failure visibility.",
        ],
      },
      {
        heading: "Impact",
        bullets: [
          "Reduced build time per product by standardizing AI adapters, file chunking, and deploy scripts.",
          "Kept AI features shippable with fallbacks (template outputs, cached results) to avoid blocking on LLM availability.",
          "Enabled internal operators to work safely in IntelliCheck (admin-only tool) while maintaining auditability and secure document flows.",
        ],
      },
    ],
    stack: [
      "React/Next",
      "TypeScript",
      "Node.js",
      "Python",
      "FastAPI",
      "Bedrock (Claude)",
      "OpenAI",
      "PostgreSQL",
      "DynamoDB",
      "S3",
      "CloudFront",
      "API Gateway",
      "ALB",
      "Lambda",
      "ECS",
      "SQS",
      "Cognito/JWT",
    ],
  },
  perpetual: {
    company: "Perpetual",
    title: "Software Engineer / Project Manager",
    dates: "Mar 2025 to Aug 2025",
    location: "New York, NY · On-site",
    external: {
      website: null,
      repo: null,
    },
    summary:
      "Split role across two client engagements. For FS Investments, owned automated regression and release quality (web). For TaylorMade Golf, managed a small team through a referral-system redesign and CMS migration. Blended QA automation, cloud workflows, and product/project leadership.",
    sections: [
      {
        heading: "Overview",
        bullets: [
          "Partnered with client stakeholders and internal engineering/design to ship reliable web/mobile experiences on tight timelines.",
          "Balanced hands-on QA automation and cloud validations (FS Investments) with sprint planning, backlog management, and analytics reporting (TaylorMade).",
        ],
      },
      {
        heading:
          "FS Investments · QA Automation, Release Quality & Engineering",
        bullets: [
          "Built and maintained a regression suite of ~80–100 Testim E2E tests, with custom JavaScript for UI assertions, redirect accuracy, and API status/payload checks.",
          "Integrated Testim with Azure DevOps pipelines for daily scheduled runs; cut manual regression from hours to minutes and increased release confidence.",
          "Configured and validated AWS workflows (S3 for content, CloudFront CDN, CloudWatch logs/alarms, Lambda for automated email/file-overwrite jobs).",
          "Triaged and tracked defects with developers; contributed targeted fixes to API/automation scripts when needed to unblock releases.",
        ],
      },
      {
        heading: "TaylorMade Golf · Product & Project Management",
        bullets: [
          "Directed the redesign of the mobile-app referral system and migration to Webflow CMS; coordinated a designer + engineer in biweekly sprints.",
          "Owned backlog, sprint planning, and status reporting in Notion; ran weekly client + internal check-ins with clear deliverables and risks.",
          "Proposed and prototyped a wedge comparison tool in Figma; approved by the client and correlated with a ~10% lift in app usage within three months.",
          "Delivered monthly analytics reports on app/referral metrics and prioritized fixes (e.g., case-sensitivity bug preventing points allocation).",
        ],
      },
      {
        heading: "Tooling & Process",
        bullets: [
          "Testim (E2E), JavaScript assertions; Postman/lightweight scripts for API spot checks.",
          "Azure DevOps for CI/CD scheduling and reporting; Notion for backlog/sprint ops.",
          "AWS: S3, CloudFront, CloudWatch, Lambda for notifications and content jobs.",
          "Design/PM: Webflow, Figma; tracking in Jira/Linear as needed per client space.",
        ],
      },
      {
        heading: "Impact",
        bullets: [
          "Manual regression effort reduced from hours to minutes; earlier defect discovery improved release quality.",
          "Resolved long-standing referral issues and delivered UX enhancements that boosted mobile engagement (~10%).",
          "Established repeatable patterns for QA gates, analytics reporting, and sprint hygiene across both engagements.",
        ],
      },
    ],
    stack: [
      "Testim",
      "JavaScript",
      "Azure DevOps",
      "AWS (S3, CloudFront, CloudWatch, Lambda)",
      "Webflow",
      "Figma",
      "Notion",
    ],
  },

  "ps-medical-systems": {
    company: "PS Medical Systems LLC",
    title: "Full Stack Software Developer",
    dates: "Sep 2023 to Jan 2025",
    location: "New York, NY · Hybrid",
    external: {
      website: "http://www.psmedicalsys.com/",
      repo: null,
    },
    summary:
      "Contributed to eWebStaffing, a web-based back-office platform for medical-staffing agencies, covering credentialing, scheduling, payroll, and billing. Focused on feature delivery, API integration, performance tuning, and UI/UX improvements.",
    sections: [
      {
        heading: "Overview",
        bullets: [
          "Worked on eWebStaffing, a multi-module platform used by staffing agencies to manage clinicians and operations end-to-end.",
          "Collaborated with a small cross-functional team in a startup setting; took features from spec → implementation → release.",
        ],
      },
      {
        heading: "Role & Scope",
        bullets: [
          "Built and refined UI flows in React for credentialing, scheduling, and reporting.",
          "Implemented/updated RESTful endpoints and data validations; wrote migration scripts for data consistency.",
          "Partnered with stakeholders to gather requirements and iterate on designs for clarity and compliance.",
        ],
      },
      {
        heading: "Platform Highlights (eWebStaffing)",
        bullets: [
          "Credential Management & Compliance: tracked licenses/certifications; added alerts for upcoming expirations.",
          "Scheduling & Shift Management: prevented double-booking with server-side and client-side validation.",
          "Payroll & Billing: automated calculations and generated exportable reports for accounting workflows.",
          "Digital forms & signatures and role-based access to support operational controls.",
        ],
      },
      {
        heading: "Technical Implementation",
        bullets: [
          "Frontend: React components with semantic HTML; utility-first styling for consistent spacing and responsive layouts.",
          "APIs & Data: designed/consumed REST endpoints; optimized query patterns and indexing in PostgreSQL.",
          "Jobs/Automation: scheduled tasks for credential-expiry notifications and periodic report generation.",
          "Observability: added logging around edge cases (overlapping shifts, stale credentials) for faster triage.",
        ],
      },
      {
        heading: "Impact",
        bullets: [
          "Improved UX in key flows (credentialing, scheduling); internal feedback noted faster task completion and fewer support escalations.",
          "Reduced manual effort by automating recurring notifications and exports.",
          "Established patterns (validation, error handling, audit fields) reused across modules for consistency.",
        ],
      },
      {
        heading: "Challenges & Lessons",
        bullets: [
          "Hardened validation to handle real-world scheduling edge cases (overtime windows, overlapping assignments).",
          "Aligned API contracts with UI needs; documented payloads and error shapes to streamline collaboration.",
        ],
      },
    ],
    stack: [
      "React",
      "Node.js",
      "PostgreSQL",
      "Amazon Web Services",
      "REST APIs",
      "UI/UX",
      "Git",
      "Jira",
    ],
  },

  "pharos-laser-repair": {
    company: "Pharos Laser Repair",
    title: "Web Developer",
    dates: "Sep 2022 to Aug 2023",
    location: "New York, NY · Hybrid",
    external: {
      website: "https://pharoslaserrepair.com",
      repo: null,
    },
    summary:
      "Designed, built, and deployed a responsive marketing site that clearly communicates services, captures inquiries, and establishes credibility for a specialized medical-device repair business.",
    sections: [
      {
        heading: "Overview",
        bullets: [
          "Partnered with the owner to define goals, sitemap, and content structure for a clear, trust-forward web presence.",
          "Delivered a modern, mobile-first site with accessible typography, structured content sections, and prominent calls-to-action.",
        ],
      },
      {
        heading: "Role & Scope",
        bullets: [
          "Sole developer responsible for UI/UX, frontend implementation, deployment, and basic analytics/SEO setup.",
          "Iterated on wireframes and visual direction, aligning design choices (color, spacing, iconography) with brand tone.",
        ],
      },
      {
        heading: "Technical Implementation",
        bullets: [
          "Built the frontend with React, using semantic HTML and utility-first CSS for consistent spacing, scales, and responsiveness.",
          "Added interactive components (sticky navigation, section anchors, cards, and CTA blocks) to guide users through services and contact.",
          "Implemented a contact form with EmailJS to route inquiries directly to the business inbox without managing a custom backend.",
          "Structured data for services and contact info to keep content maintainable and easily adjustable.",
        ],
      },
      {
        heading: "Infrastructure & Ops",
        bullets: [
          "Hosted static assets on AWS S3 with CloudFront CDN for global performance and TLS.",
          "Managed domain and DNS via Route 53; configured caching headers and compression for faster page loads.",
          "Set up basic privacy-friendly analytics and search-engine metadata (title, descriptions, Open Graph) for improved discovery.",
        ],
      },
      {
        heading: "Impact",
        bullets: [
          "Delivered a fast, credible site that improved clarity around services (consultation, maintenance, on-site diagnostics, loaner units).",
          "Reduced friction for new inquiries by surfacing contact channels prominently and enabling direct email from the site.",
          "Provided a scalable foundation so future updates (blog, FAQs, before/after gallery) can be added with minimal rework.",
        ],
      },
      {
        heading: "Lessons & Next Steps",
        bullets: [
          "Consider a lightweight CMS (e.g., Contentful, Sanity) to let the owner update content without code changes.",
          "Add structured data (LocalBusiness, FAQ) to strengthen local SEO and rich results.",
          "Expand conversion tracking to attribute contact form submissions to specific pages or campaigns.",
        ],
      },
    ],
    stack: [
      "JavaScript",
      "React",
      "HTML",
      "CSS",
      "SQL",
      "Amazon Web Services",
      "EmailJS",
    ],
  },
};
