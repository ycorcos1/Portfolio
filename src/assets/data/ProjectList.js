// // src/assets/data/ProjectList.js
// // Portfolio IMGS
// import portfolio_cover from "../images/projects/portfolio-website-imgs/portfolio-cover.png";
// import awsportfoliodiagram from "../images/projects/portfolio-website-imgs/portfolioawsdiagram.jpg";

// // AWS Quiz App IMGS
// import aws_quiz_cover from "../images/projects/aws-quiz-app-imgs/aws-quiz-cover.png";
// import aws_quiz_home_dark from "../images/projects/aws-quiz-app-imgs/aws-quiz-home-dark.png";
// import aws_quiz_home_light from "../images/projects/aws-quiz-app-imgs/aws-quiz-home-light.png";
// import aws_quiz_practic_correct_dark from "../images/projects/aws-quiz-app-imgs/aws-quiz-practice-correct-dark.png";
// import aws_quiz_practice_incorrect_dark from "../images/projects/aws-quiz-app-imgs/aws-quiz-practice-incorrect-dark.png";
// import aws_quiz_reveal_dark from "../images/projects/aws-quiz-app-imgs/aws-quiz-reveal-dark.png";
// import aws_quiz_reveal_light from "../images/projects/aws-quiz-app-imgs/aws-quiz-reveal-light.png";
// import aws_quiz_toggle_dark from "../images/projects/aws-quiz-app-imgs/aws-quiz-toggle-dark.png";
// import aws_quiz_topic_dark from "../images/projects/aws-quiz-app-imgs/aws-quiz-topic-dark.png";

// // Track My Job IMGS
// import trackmyjob_cover from "../images/projects/trackmyjob-imgs/trackmyjob-cover.png";
// import trackmyjob_login from "../images/projects/trackmyjob-imgs/trackmyjob-login.png";
// import trackmyjob_incorrectpassword from "../images/projects/trackmyjob-imgs/trackmyjob-incorrectpass.png";
// import trackmyjob_dashboard from "../images/projects/trackmyjob-imgs/trackmyjob-dashboard.png";
// import trackmyjob_sortingfilter from "../images/projects/trackmyjob-imgs/trackmyjob-sortingfilter.png";
// import trackmyjob_statusfilter from "../images/projects/trackmyjob-imgs/trackmyjob-statusfilter.png";
// import trackmtjob_emptyform from "../images/projects/trackmyjob-imgs/trackmyjob-emptyform.png";
// import trackmyjob_changepass from "../images/projects/trackmyjob-imgs/trackmyjob-changepass.png";
// import trackmyjob_changepasswrong1 from "../images/projects/trackmyjob-imgs/trackmyjob-changepasswrong1.png";
// import trackmyjob_changepasswrong2 from "../images/projects/trackmyjob-imgs/trackmyjob-changepasswrong2.png";
// import trackmyjob_changepassgood from "../images/projects/trackmyjob-imgs/trackmyjob-changepassgood.png";

// // LiveBall IMGS
// import liveball_cover from "../images/projects/liveball-imgs/liveball-cover.png";
// import liveball_games from "../images/projects/liveball-imgs/liveball-games.jpg";
// import liveball_nogames from "../images/projects/liveball-imgs/liveball-nogames.png";

// // MovieBud IMGS
// import moviebud_cover from "../images/projects/moviebud-imgs/moviebud-cover.png";
// import moviebud from "../images/projects/moviebud-imgs/moviebud.jpg";

// // News 4 Us IMGS
// import news4us_cover from "../images/projects/news4us-imgs/news4us-cover.png";
// import news4us from "../images/projects/news4us-imgs/news4us.jpg";

// // Bank JDBC IMGS
// import bankJDBC_cover from "../images/projects/bank-jdbc-imgs/bankjdbc-cover.png";
// import bankJDBC from "../images/projects/bank-jdbc-imgs/bankJDBC.jpg";

// // SmartSummarizer IMGS
// import smartsummarizer_cover from "../images/projects/smartsummarizer-imgs/smartsummarizer-cover.png";
// import smartsummarizer_results from "../images/projects/smartsummarizer-imgs/smartsummarizer-results.jpg";
// import smartsummarizer_home from "../images/projects/smartsummarizer-imgs/smartsummarizer-home.png";

// // FactVerse IMGS
// import factverse_cover from "../images/projects/factverse-imgs/factverse-cover.png";
// import factverse_lightmain from "../images/projects/factverse-imgs/factverse-lightmain.png";
// import factverse_darkmain from "../images/projects/factverse-imgs/factverse-darkmain.png";
// import factverse_lightsave from "../images/projects/factverse-imgs/factverse-lightsave.png";
// import factverse_darksave from "../images/projects/factverse-imgs/factverse-darksave.png";

// // Wordle Clone IMGS
// import wordleclone_cover from "../images/projects/wordle-imgs/wordle-cover.png";
// import wordleclone from "../images/projects/wordle-imgs/wordleclone.jpg";

// // DreamWeaver AI IMGS
// import dreamwaver_cover from "../images/projects/dreamweaver-imgs/dreamweaver-cover.png";
// import dreamweaver_futuristic from "../images/projects/dreamweaver-imgs/dreamweaver_futuristic.jpg";
// import dreamweaver_home from "../images/projects/dreamweaver-imgs/dreamweaver-home.png";
// import dreamweaver_generating from "../images/projects/dreamweaver-imgs/dreamweaver-generating.png";
// import dreamweaver_reddragon from "../images/projects/dreamweaver-imgs/dreamweaver_reddragon.png";

// export const ProjectList = [
//   {
//     name: "My Portfolio Website",
//     slug: "portfolio-website",
//     skills:
//       "React.js, Node.JS, JavaScript, HTML, CSS, Amazon Route 53, AWS CloudFront, AWS Certificate Manager, Amazon S3",
//     sourcecode: "https://github.com/ycorcos1/Portfolio",
//     description:
//       "Designed an online personal portfolio static website that allows users from all over the world to view my past experiences and projects. Front-end development using the React framework with added MUI components. Used AWS to host the website and deliver content using AWS CloudFront, Amazon S3 and Amazon Route 53. Deployed to AWS using Terraform",
//     sourcecode2:
//       "https://github.com/ycorcos1/Terraform-Static-Website-Deployment",
//     sourcecode2_name: "Click To See Terraform Source Code",
//     cover: portfolio_cover,
//     media: [awsportfoliodiagram],
//     whyBuilt:
//       "I wanted a professional home that reflects my engineering style—clean, fast, and cloud-native—while giving me a playground to practice Infrastructure as Code and content delivery best practices.",
//     whatIDid:
//       "Designed the UI system with reusable components, accessibility in mind, and subtle motion via Framer Motion. Provisioned S3/CloudFront/Route 53 with Terraform, enabled HTTPS via ACM, and configured long-lived caching strategies and invalidations for efficient deploys.",
//     whatIUsed:
//       "React, TailwindCSS, Framer Motion, AWS (S3, CloudFront, Route 53, ACM), Terraform, GitHub Actions for CI.",
//   },
//   {
//     name: "AWS Quiz App (Solutions Architect Associate)",
//     slug: "aws-quiz-app",
//     skills: "React.js, Node.JS, JavaScript, HTML, CSS, Vercel",
//     sourcecode: "https://github.com/ycorcos1/aws-sa-quiz-app",
//     description:
//       "Interactive quiz app for AWS SAA exam practice with review and reveal modes, dark/light theming, and topic-based study flows.",
//     website: "https://awsquiz-git-master-yahav-corcos-projects.vercel.app/",
//     cover: aws_quiz_cover,
//     media: [
//       aws_quiz_home_dark,
//       aws_quiz_home_light,
//       aws_quiz_toggle_dark,
//       aws_quiz_practic_correct_dark,
//       aws_quiz_practice_incorrect_dark,
//       aws_quiz_reveal_dark,
//       aws_quiz_reveal_light,
//       aws_quiz_topic_dark,
//     ],
//     whyBuilt:
//       "I needed a focused way to drill AWS concepts quickly and track weak areas while preparing for the SAA certification.",
//     whatIDid:
//       "Built a lightweight question engine with reveal/practice modes, keyboard navigation, and topic filtering. Implemented state management and a theme system with graceful persistence across sessions.",
//     whatIUsed:
//       "React, Context API, localStorage for persistence, Vercel for hosting; component-driven theming and utility-first styling.",
//   },
//   {
//     name: "TrackMyJob",
//     slug: "trackmyjob",
//     skills:
//       "React.js, JavaScript, HTML, CSS, Node.js, Express.js, PostgreSQL (NeonDB), Vercel, JSON Web Token, bcrypt.js, React Context API",
//     sourcecode: "https://github.com/ycorcos1/job-tracker",
//     description:
//       "Track job applications end-to-end—store roles, companies, dates, statuses, sources, and notes with secure auth and responsive UI.",
//     website: "https://job-tracker-wine.vercel.app/login",
//     cover: trackmyjob_cover,
//     media: [
//       trackmyjob_login,
//       trackmyjob_incorrectpassword,
//       trackmyjob_dashboard,
//       trackmyjob_sortingfilter,
//       trackmyjob_statusfilter,
//       trackmtjob_emptyform,
//       trackmyjob_changepass,
//       trackmyjob_changepasswrong1,
//       trackmyjob_changepasswrong2,
//       trackmyjob_changepassgood,
//     ],
//     whyBuilt:
//       "My spreadsheet for tracking applications wasn’t scalable or reliable. I wanted structure, searchability, and a clean UX.",
//     whatIDid:
//       "Designed a normalized schema in Postgres, built JWT-based auth with bcrypt, and implemented filtering/sorting and pagination. Deployed the frontend and API for a smooth, low-latency experience.",
//     whatIUsed:
//       "React, Context API, Express.js, PostgreSQL (NeonDB), JWT, bcrypt, Vercel; form validation and error handling throughout.",
//   },
//   {
//     name: "LiveBall",
//     slug: "liveball",
//     skills: "Chrome Developer Tools, JavaScript, HTML, Web API (api-sports)",
//     sourcecode: "https://github.com/ycorcos1/LiveBall/tree/main",
//     description:
//       "Chrome extension that shows the current day’s NBA slate with live score updates using API-SPORTS.",
//     website: "https://liveball.s3.us-east-2.amazonaws.com/index.html",
//     cover: liveball_cover,
//     media: [liveball_games, liveball_nogames],
//     whyBuilt:
//       "I wanted instant access to live game scores without hopping between tabs or sites.",
//     whatIDid:
//       "Built the extension UI and background scripts, integrated Basketball API endpoints, and added smart polling with minimal quota usage.",
//     whatIUsed:
//       "JavaScript, Chrome Extension APIs (manifest v3), API-SPORTS, simple caching and debouncing strategies.",
//   },
//   {
//     name: "DreamWeaver AI (MVP)",
//     slug: "dreamweaver-ai-mvp",
//     skills: "React.js, JavaScript, HTML, CSS, Vercel, RapidAPI",
//     sourcecode: "https://github.com/ycorcos1/dreamweaver-ai-mvp",
//     description:
//       "Text-to-image MVP that generates artwork from prompts with a simple, responsive UI and download support.",
//     website: "https://dreamweaver-ai-mvp.vercel.app/",
//     cover: dreamwaver_cover,
//     media: [
//       dreamweaver_home,
//       dreamweaver_futuristic,
//       dreamweaver_generating,
//       dreamweaver_reddragon,
//     ],
//     whyBuilt:
//       "To explore multimodal AI and ship a minimal but delightful tool for creative experimentation.",
//     whatIDid:
//       "Integrated a T2I API via RapidAPI, built prompt controls and generation states, and added a gallery preview with download flow.",
//     whatIUsed:
//       "React, REST integration via RapidAPI, Vercel deploys, lightweight state management, and responsive design patterns.",
//   },
//   {
//     name: "SmartSummarizer",
//     slug: "smartsummarizer",
//     skills: "React, Node.js, JavaScript, HTML, CSS, Vercel, Hugging Face API",
//     sourcecode: "https://github.com/ycorcos1/Smart-Summarizer",
//     description:
//       "Summarizes long-form text into concise takeaways using NLP models with copy and PDF export support.",
//     website: "https://smart-summarizer-ten.vercel.app",
//     cover: smartsummarizer_cover,
//     media: [smartsummarizer_home, smartsummarizer_results],
//     whyBuilt:
//       "I read a lot of technical content and wanted a fast way to distill the signal without losing context.",
//     whatIDid:
//       "Hooked into Hugging Face transformers, built a clean input/output experience, added clipboard and PDF export, and tuned prompt/length options.",
//     whatIUsed:
//       "React, Hugging Face Inference API, Vercel, client-side PDF generation, and accessible form components.",
//   },
//   {
//     name: "FactVerse",
//     slug: "factverse",
//     skills:
//       "React.js, Node.js, JavaScript, HTML, CSS, Vercel, Useless Facts API",
//     sourcecode: "https://github.com/ycorcos1/factverse",
//     description:
//       "Daily facts with a minimalist UI, dark mode, and quick copy—to make learning a tiny habit.",
//     website: "https://factverse.vercel.app",
//     cover: factverse_cover,
//     media: [
//       factverse_lightmain,
//       factverse_darkmain,
//       factverse_lightsave,
//       factverse_darksave,
//     ],
//     whyBuilt:
//       "To build a tiny, joyful product that encourages curiosity and shows off a polished micro-interaction loop.",
//     whatIDid:
//       "Implemented theming, batching, and copy-to-clipboard with graceful loading states and API error handling.",
//     whatIUsed:
//       "React, fetch API, Vercel, localStorage for preferences, and utility-first styling.",
//   },
//   {
//     name: "Bank JDBC",
//     slug: "bank-jdbc",
//     skills: "Java, Windows Builder, PostgreSQL, Spring JDBC, Maven",
//     sourcecode: "https://github.com/ycorcos1/Bank-JDBC",
//     description:
//       "Desktop banking demo app with account creation, auth, transactions, and recent activity view.",
//     cover: bankJDBC_cover,
//     media: [bankJDBC],
//     whyBuilt:
//       "To strengthen my Java fundamentals and practice JDBC data access patterns with a tangible use case.",
//     whatIDid:
//       "Designed DAO layer for CRUD and transaction history, built a desktop UI, and implemented validations and error surfacing.",
//     whatIUsed:
//       "Java, Spring JDBC, PostgreSQL, Maven, and Windows Builder for the GUI.",
//   },
//   {
//     name: "MovieBud",
//     slug: "moviebud",
//     skills: "React.js, Node.JS, JavaScript, HTML, CSS, TheMovieDB API",
//     sourcecode: "https://github.com/ycorcos1/MovieBud",
//     description:
//       "Helps you pick a movie with genre filters, details, and quick re-rolls—because ‘what should we watch?’ is hard.",
//     website: "http://moviebud.s3-website-us-east-1.amazonaws.com",
//     cover: moviebud_cover,
//     media: [moviebud],
//     whyBuilt:
//       "Friends and I could never decide on a movie; I wanted a lightweight picker with fun randomness.",
//     whatIDid:
//       "Integrated TMDB, added genre filters and re-roll, and built a responsive card layout with caching to reduce redundant requests.",
//     whatIUsed:
//       "React, TMDB API, AWS S3 static hosting, and client-side state caching.",
//   },
//   {
//     name: "News 4 Us",
//     slug: "news-4-us",
//     skills: "React.js, Node.JS, JavaScript, HTML, CSS, NewsAPI",
//     sourcecode: "https://github.com/ycorcos1/News4Us",
//     description:
//       "Topic and keyword-driven news reader with recency sorting and a distraction-free reading view.",
//     website: "http://news4us.s3-website-us-east-1.amazonaws.com",
//     cover: news4us_cover,
//     media: [news4us],
//     whyBuilt:
//       "I wanted a lean interface to scan headlines fast and dive only when it’s worth it.",
//     whatIDid:
//       "Hooked up NewsAPI queries, added keyword and category filters, and built a simple reading panel that respects typography and contrast.",
//     whatIUsed:
//       "React, NewsAPI, AWS S3 static hosting, and modular UI components.",
//   },
//   {
//     name: "Wordle Clone",
//     slug: "wordle-clone",
//     skills: "React.js, Node.JS, JavaScript, HTML, CSS",
//     sourcecode: "https://github.com/ycorcos1/Wordle-Clone",
//     description:
//       "Faithful Wordle clone with keyboard interactions, color feedback, and game state handling.",
//     website: "http://react-wordle-clone.s3-website-us-east-1.amazonaws.com/",
//     cover: wordleclone_cover,
//     media: [wordleclone],
//     whyBuilt:
//       "A fun way to practice React state modeling and game logic with polished interactions.",
//     whatIDid:
//       "Implemented guess validation, win/lose flows, and an on-screen keyboard with accessible color states.",
//     whatIUsed:
//       "React, custom hooks for game state, localStorage for persistence, and responsive layout.",
//   },
// ];

import { loadProjectMedia } from "../../utils/mediaLoader";

// Load each folder once. The name must match your folder names under /images/projects/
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

export const ProjectList = [
  {
    name: "My Portfolio Website",
    slug: "portfolio-website",
    skills:
      "React.js, Node.JS, JavaScript, HTML, CSS, Amazon Route 53, AWS CloudFront, AWS Certificate Manager, Amazon S3",
    sourcecode: "https://github.com/ycorcos1/Portfolio",
    description:
      "Designed an online personal portfolio static website that allows users from all over the world to view my past experiences and projects. Front-end development using the React framework with added MUI components. Used AWS to host the website and deliver content using AWS CloudFront, Amazon S3 and Amazon Route 53. Deployed to AWS using Terraform",
    sourcecode2:
      "https://github.com/ycorcos1/Terraform-Static-Website-Deployment",
    sourcecode2_name: "Click To See Terraform Source Code",
    cover: portfolioMedia.cover,
    media: portfolioMedia.media,
    whyBuilt:
      "I wanted a professional home that reflects my engineering style—clean, fast, and cloud-native—while giving me a playground to practice Infrastructure as Code and content delivery best practices.",
    whatIDid:
      "Designed the UI system with reusable components, accessibility in mind, and subtle motion via Framer Motion. Provisioned S3/CloudFront/Route 53 with Terraform, enabled HTTPS via ACM, and configured long-lived caching strategies and invalidations for efficient deploys.",
    whatIUsed:
      "React, TailwindCSS, Framer Motion, AWS (S3, CloudFront, Route 53, ACM), Terraform, GitHub Actions for CI.",
  },
  {
    name: "AWS Quiz App (Solutions Architect Associate)",
    slug: "aws-quiz-app",
    skills: "React.js, Node.JS, JavaScript, HTML, CSS, Vercel",
    sourcecode: "https://github.com/ycorcos1/aws-sa-quiz-app",
    description:
      "Interactive quiz app for AWS SAA exam practice with review and reveal modes, dark/light theming, and topic-based study flows.",
    website: "https://awsquiz-git-master-yahav-corcos-projects.vercel.app/",
    cover: awsQuizMedia.cover,
    media: awsQuizMedia.media,
    whyBuilt:
      "I needed a focused way to drill AWS concepts quickly and track weak areas while preparing for the SAA certification.",
    whatIDid:
      "Built a lightweight question engine with reveal/practice modes, keyboard navigation, and topic filtering. Implemented state management and a theme system with graceful persistence across sessions.",
    whatIUsed:
      "React, Context API, localStorage for persistence, Vercel for hosting; component-driven theming and utility-first styling.",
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
    whyBuilt:
      "My spreadsheet for tracking applications wasn’t scalable or reliable. I wanted structure, searchability, and a clean UX.",
    whatIDid:
      "Designed a normalized schema in Postgres, built JWT-based auth with bcrypt, and implemented filtering/sorting and pagination. Deployed the frontend and API for a smooth, low-latency experience.",
    whatIUsed:
      "React, Context API, Express.js, PostgreSQL (NeonDB), JWT, bcrypt, Vercel; form validation and error handling throughout.",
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
    whyBuilt:
      "I wanted instant access to live game scores without hopping between tabs or sites.",
    whatIDid:
      "Built the extension UI and background scripts, integrated Basketball API endpoints, and added smart polling with minimal quota usage.",
    whatIUsed:
      "JavaScript, Chrome Extension APIs (manifest v3), API-SPORTS, simple caching and debouncing strategies.",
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
    whyBuilt:
      "To explore multimodal AI and ship a minimal but delightful tool for creative experimentation.",
    whatIDid:
      "Integrated a T2I API via RapidAPI, built prompt controls and generation states, and added a gallery preview with download flow.",
    whatIUsed:
      "React, REST integration via RapidAPI, Vercel deploys, lightweight state management, and responsive design patterns.",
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
    whyBuilt:
      "I read a lot of technical content and wanted a fast way to distill the signal without losing context.",
    whatIDid:
      "Hooked into Hugging Face transformers, built a clean input/output experience, added clipboard and PDF export, and tuned prompt/length options.",
    whatIUsed:
      "React, Hugging Face Inference API, Vercel, client-side PDF generation, and accessible form components.",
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
    whyBuilt:
      "To build a tiny, joyful product that encourages curiosity and shows off a polished micro-interaction loop.",
    whatIDid:
      "Implemented theming, batching, and copy-to-clipboard with graceful loading states and API error handling.",
    whatIUsed:
      "React, fetch API, Vercel, localStorage for preferences, and utility-first styling.",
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
    whyBuilt:
      "To strengthen my Java fundamentals and practice JDBC data access patterns with a tangible use case.",
    whatIDid:
      "Designed DAO layer for CRUD and transaction history, built a desktop UI, and implemented validations and error surfacing.",
    whatIUsed:
      "Java, Spring JDBC, PostgreSQL, Maven, and Windows Builder for the GUI.",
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
    whyBuilt:
      "Friends and I could never decide on a movie; I wanted a lightweight picker with fun randomness.",
    whatIDid:
      "Integrated TMDB, added genre filters and re-roll, and built a responsive card layout with caching to reduce redundant requests.",
    whatIUsed:
      "React, TMDB API, AWS S3 static hosting, and client-side state caching.",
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
    whyBuilt:
      "I wanted a lean interface to scan headlines fast and dive only when it’s worth it.",
    whatIDid:
      "Hooked up NewsAPI queries, added keyword and category filters, and built a simple reading panel that respects typography and contrast.",
    whatIUsed:
      "React, NewsAPI, AWS S3 static hosting, and modular UI components.",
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
    whyBuilt:
      "A fun way to practice React state modeling and game logic with polished interactions.",
    whatIDid:
      "Implemented guess validation, win/lose flows, and an on-screen keyboard with accessible color states.",
    whatIUsed:
      "React, custom hooks for game state, localStorage for persistence, and responsive layout.",
  },
];
