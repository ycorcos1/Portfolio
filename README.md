# Yahav Corcos | Portfolio

[Live website](https://www.yahavcorcos.com) · [LinkedIn](https://www.linkedin.com/in/yahavcorcos)

The portfolio uses React, React Router, Tailwind CSS and Framer Motion. Its existing hosting stack uses S3, CloudFront and Route 53.

## Features

- Interactive CodeSensei, StenoAI and IntelliCheck samples with animated data flows that support pause, replay and manual navigation
- Project search, shareable filters, an archive and media galleries
- Keyboard search with Ctrl+K or Cmd+K, a responsive menu and light and dark themes
- Expandable work history, engineering Q&A and a one-page résumé download at `/resume`
- Email and copy controls, LinkedIn and an optional EmailJS form

## Updating content

Edit `src/assets/data/Showcase.js` for the featured projects, `src/assets/data/ProjectList.js` for case studies, source repositories and video walkthroughs, and `src/assets/data/ExperienceList.js` for the timeline and résumé. The interactive samples live in `src/components/Showcase.js`. Run `npm start` for local development.

## Portfolio preview and navigation tests

For the full release build and browser checks, run these commands from the repository root. No AWS account is needed. The production workflow uses Chrome already installed on the runner.

```sh
npm ci
npm ci --prefix scripts/ci --ignore-scripts
scripts/ci/node_modules/.bin/playwright install chromium
npm run build
NODE_PATH="$PWD/scripts/ci/node_modules" node scripts/check-navigation.cjs
```

To use an existing Chromium executable, export `CHROMIUM_PATH` and skip the browser installation. Without the browser dependencies, local development still offers printing and regular project links. CI requires the PDF and share previews. The browser checks serve local files and block external requests. They cover the homepage actions, routes, mobile menu, sample interactions, search, theme, filters, media and résumé.

Use **Copy share link** on a case study for a project-specific social preview. The build renders branded 1200 × 630 JPEGs, static Open Graph pages and the résumé under a versioned `/static/share/` path. Each shared page links to the current case study. Regular React routes still serve the common homepage metadata to crawlers. Project colors live in `src/utils/projectTheme.js`.

The separate release simulations require Bash 4+, jq and Python 3. Run `bash scripts/ci/test-deploy.sh` and `python3 -B scripts/ci/test_setup_aws.py` from the repository root. Both use simulated AWS responses.

The interactive project samples use fictional input and deterministic local state. The Q&A is editorial content. Neither calls an AI provider.

All variables beginning with `REACT_APP_` are visible in the client build. Only supply public values. Set `REACT_APP_CURRENT_EMPLOYER` and `REACT_APP_CONTACT_EMAIL` to override the public defaults. The contact form appears only when all three EmailJS settings are provided.

## Automated checks and publishing

[GitHub Actions](.github/workflows/portfolio.yml) builds and tests pull requests into `master` and pushes to `master` while this repository is public. Automatic S3 publishing is disabled by default. Check AWS access and publish once from separate manual options. CloudFront refreshes on normal cache expiry. See the [deployment guide](DEPLOYMENT.md) for setup, costs, safeguards and recovery.
