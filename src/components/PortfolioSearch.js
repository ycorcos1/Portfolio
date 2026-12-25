import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { featured } from "../assets/data/Showcase";

const answers = [
  {
    title: "Home",
    path: "/",
    text: "Interactive samples and selected work.",
    keywords: "yahav corcos home",
  },
  {
    title: "Résumé",
    path: "/resume",
    text: "A printable summary of experience, skills and projects.",
    keywords: "resume cv pdf print",
  },
  ...featured.map((p) => ({
    title: p.name,
    path: "/projects/" + p.slug,
    text: p.intro,
    keywords: p.area + " AI " + p.tools.join(" "),
  })),
  {
    title: "Experience",
    path: "/experience",
    text: "Explore my work in AI engineering, full-stack development and automated testing.",
    keywords: "jobs career gauntlet perpetual testim",
  },
  {
    title: "Projects",
    path: "/projects",
    text: "Browse projects by technology or area of work.",
    keywords: "work gallery mobile backend cloud",
  },
  {
    title: "About",
    path: "/about",
    text: "Read about my background, education and approach to building software.",
    keywords: "queens college degree school certification",
  },
  {
    title: "Contact",
    path: "/contact",
    text: "Get in touch or find me on LinkedIn.",
    keywords: "hire email message",
  },
];

export default function PortfolioSearch() {
  const [query, setQuery] = useState("");
  const dialog = useRef(null);
  const [projects, setProjects] = useState([]);
  function loadProjects() {
    if (!projects.length) {
      import("../assets/data/ProjectList")
        .then(({ ProjectList }) => {
          setProjects(
            ProjectList.filter((p) => !featured.some((f) => f.slug === p.slug)).map((p) => ({
              title: p.name,
              path: "/projects/" + p.slug,
              text: p.description,
              keywords: p.skills,
            }))
          );
        })
        .catch(() => {
          /* Keep the core navigation available offline. */
        });
    }
  }
  const { pathname } = useLocation();
  const terms = query.toLowerCase().match(/[a-z0-9]+/g) || [];
  const matches = [...answers, ...projects]
    .map((entry) => {
      const words = (entry.title + " " + entry.text + " " + entry.keywords).toLowerCase();
      return { ...entry, score: terms.filter((term) => words.includes(term)).length };
    })
    .filter((entry) => !terms.length || entry.score)
    .sort((a, b) => b.score - a.score);

  useEffect(() => {
    const show = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (!dialog.current.open) dialog.current.showModal();
      }
    };
    window.addEventListener("keydown", show);
    return () => window.removeEventListener("keydown", show);
  }, []);
  useEffect(() => {
    dialog.current.close();
  }, [pathname]);

  return (
    <>
      <button
        className="icon-button"
        type="button"
        onClick={() => dialog.current.showModal()}
        aria-label="Search portfolio"
        title="Search (Ctrl or Cmd + K)"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="1.8"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="10" cy="10" r="7" />
          <path d="m16 16 5 5" />
        </svg>
      </button>
      <dialog
        ref={dialog}
        className="finder"
        aria-label="Search portfolio"
        onClose={() => setQuery("")}
      >
        <div>
          <input
            onFocus={loadProjects}
            type="search"
            aria-label="Search projects and pages"
            placeholder="Search projects and pages"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && matches.length) dialog.current.querySelector("a").click();
            }}
          />
          <button type="button" aria-label="Close search" onClick={() => dialog.current.close()}>
            ×
          </button>
        </div>
        {matches.map((entry) => (
          <Link key={entry.path} to={entry.path} onClick={() => dialog.current.close()}>
            <strong>{entry.title} ↗</strong>
            {entry.text}
          </Link>
        ))}
        {!matches.length && <p role="status">No results. Try “AI”, “AWS” or “experience”.</p>}
      </dialog>
    </>
  );
}
