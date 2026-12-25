# Yahav Corcos | Portfolio

[Live website](https://www.yahavcorcos.com) · [LinkedIn](https://www.linkedin.com/in/yahavcorcos)

The portfolio uses React, React Router, Tailwind CSS and Framer Motion. Its existing hosting stack uses S3, CloudFront and Route 53.

## Features

- Interactive CodeSensei, StenoAI and IntelliCheck samples with step-by-step architecture notes
- Project search, shareable filters, an archive and media galleries
- Keyboard search with Ctrl+K or Cmd+K, a responsive menu and light and dark themes
- Expandable work history, engineering Q&A and a printer-friendly résumé at `/resume`
- A contact form when EmailJS is configured, with LinkedIn always available

## Updating content

Edit `src/assets/data/Showcase.js` for the featured projects, `src/assets/data/ProjectList.js` for case studies and links, and `src/assets/data/ExperienceList.js` for the timeline and résumé. The interactive samples live in `src/components/Showcase.js`. Run `npm start` for local development.

## Portfolio preview and navigation tests

Use `npm ci`, then `npm run build`. The existing AWS deployment is separate from local development. No AWS account is needed for the build or the browser checks.

For the optional browser checks, install Playwright locally with `npm install --no-save --package-lock=false playwright`, then run `npx playwright install chromium` and `node scripts/check-navigation.cjs`. Set `CHROMIUM_PATH` to use an existing Chromium executable. The script intercepts all requests, serves files from the local build and blocks external requests. It covers the homepage actions, routes, mobile menu, sample interactions, search, theme, filters, media and résumé.

The interactive project samples use fictional input and deterministic local state. The Q&A is editorial content. Neither calls an AI provider.

All variables beginning with `REACT_APP_` are visible in the client build. Only supply public values. Set `REACT_APP_CURRENT_EMPLOYER` and `REACT_APP_CONTACT_EMAIL` to show an employer or direct contact link. Without all three existing EmailJS settings, the contact page provides a LinkedIn link and any configured email address instead of submitting a form.
