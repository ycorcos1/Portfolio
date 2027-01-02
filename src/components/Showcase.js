import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { projectTheme } from "../utils/projectTheme";
import { featured } from "../assets/data/Showcase";

function Patch() {
  const [applied, setApplied] = useState(false);
  const sample = "   ";
  const result = applied ? sample.trim() || "Guest" : sample.trim();
  return (
    <div className="mini-editor">
      <div className="preview-bar">
        <span>profile.js</span>
        <span>Sample review</span>
      </div>
      <div className="snippet">
        <div>
          <i>1</i>
          <b>function</b> label(name) {"{"}
        </div>
        {!applied && (
          <div className="removed">
            <i>−</i> return name.trim()
          </div>
        )}
        <div className="added">
          <i>{applied ? 2 : "+"}</i> return name.trim() || 'Guest'
        </div>
        <div>
          <i>3</i>
          {"}"}
        </div>
      </div>
      <p>{applied ? "Sample check passed · 1 of 1" : "Use “Guest” when the name is blank."}</p>
      <div className="demo-foot">
        <output aria-live="polite">label(" &nbsp; ") → {JSON.stringify(result)}</output>
        <button type="button" onClick={() => setApplied(!applied)}>
          {applied ? "Undo fix" : "Apply fix"}
        </button>
      </div>
    </div>
  );
}

function Draft() {
  const [brief, setBrief] = useState(false);
  const letter = brief
    ? "Please reimburse the $450 repair cost shown on the attached invoice."
    : "Our client paid $450 for repairs on March 12. We have enclosed a copy of the paid invoice and ask that you reimburse our client for the full amount.";
  return (
    <div className="mini-editor">
      <div className="preview-bar">
        <span>Letter draft</span>
        <span>Sample case</span>
      </div>
      <div className="letter" aria-live="polite">
        <strong>Reimbursement request</strong>
        <p>{letter}</p>
      </div>
      <div className="demo-foot">
        <span>
          <span>{brief ? "Revision 2" : "Original"}</span> · {letter.split(/\s+/).length} words
        </span>
        <button type="button" onClick={() => setBrief(!brief)}>
          {brief ? "Restore original" : "Make concise"}
        </button>
      </div>
    </div>
  );
}

function Review() {
  const [asked, setAsked] = useState(false);
  return (
    <div className="mini-editor">
      <div className="preview-bar">
        <span>Review queue</span>
        <span>Sample company</span>
      </div>
      <div className="review">
        <strong>Northstar Studio</strong>
        <div>
          Registration record <span>Matched</span>
        </div>
        <div>
          Company domain <span>Matched</span>
        </div>
        <div>
          Address document <em>Missing</em>
        </div>
      </div>
      <div className="demo-foot">
        <output aria-live="polite">{asked ? "Request drafted" : "2 of 3 matched"}</output>
        <button type="button" onClick={() => setAsked(!asked)}>
          {asked ? "Discard draft" : "Request document"}
        </button>
      </div>
      {asked && <p>Please attach a document showing your registered business address.</p>}
    </div>
  );
}

const demos = { codesensei: Patch, "steno-ai": Draft, intellicheck: Review };

export function Demo({ slug }) {
  const Example = demos[slug];
  return Example ? (
    <div className="preview-stage">
      <Example />
    </div>
  ) : null;
}

const symbols = {
  Monaco: "M8 5l-6 7 6 7m8-14 6 7-6 7M14 3l-4 18",
  Lambda: "M5 3h5l8 18h4M3 21l9-13",
  Bedrock: "M12 2l10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5",
  S3: "M3 6c0-5 18-5 18 0S3 11 3 6v12c0 5 18 5 18 0V6M3 12c0 5 18 5 18 0",
  "Y.js": "M4 2h11l5 5v15H4zM14 2v6h6M8 12h8M8 16h6",
  Intake: "M3 4h7l2 3h9v13H3zM12 10v7m-3-3 3 3 3-3",
  Analysis: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0zm-2 5 6 6",
  Review: "M12 2l9 4v6q0 6-9 10-9-4-9-10V6zM8 12l3 3 5-6",
};

export function Architecture({ project }) {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [preference] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)"));
  const [reduced, setReduced] = useState(preference.matches);
  const last = project.flow.length - 1;

  useEffect(() => {
    const update = () => {
      setReduced(preference.matches);
      if (preference.matches) setPlaying(false);
    };
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, [preference]);

  useEffect(() => {
    if (!playing || reduced) return;
    const timer = setTimeout(() => {
      setStep(step + 1);
      if (step + 1 === last) setPlaying(false);
    }, 3200);
    return () => clearTimeout(timer);
  }, [playing, step, last, reduced]);

  function toggle() {
    if (!playing && step === last) setStep(0);
    setPlaying(!playing);
  }

  return (
    <section className="flow">
      <div className="flow-header">
        <h2>How it works</h2>
        {reduced ? (
          <button type="button" onClick={() => setStep(step === last ? 0 : step + 1)}>
            {step === last ? "Start over" : "Next step"}
          </button>
        ) : (
          <button type="button" onClick={toggle}>
            <span aria-hidden="true">{playing ? "Ⅱ " : "▷ "}</span>
            {playing ? "Pause" : step === last ? "Replay" : "Play flow"}
          </button>
        )}
      </div>
      <div className="flow-path" role="group" aria-label="Data flow">
        {project.flow.map(([name], index) => (
          <React.Fragment key={name}>
            {index > 0 && (
              <span
                aria-hidden="true"
                className={playing && index === step + 1 ? "travel" : index <= step ? "passed" : ""}
              />
            )}
            <button
              type="button"
              aria-pressed={index === step}
              onClick={() => {
                setPlaying(false);
                setStep(index);
              }}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                stroke="currentColor"
                fill="none"
                strokeWidth="1.7"
                strokeLinejoin="round"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d={symbols[name]} />
              </svg>
              {name}
            </button>
          </React.Fragment>
        ))}
      </div>
      <p aria-live="polite" aria-atomic="true">
        <span className="sr-only">{project.flow[step][0]} </span>
        {project.flow[step][1]}
      </p>
    </section>
  );
}

export default function Showcase() {
  const [project, setProject] = useState(featured[0]);
  return (
    <section className="wrap work" aria-labelledby="featured-title">
      <div className="section-row">
        <h2 id="featured-title">Featured projects</h2>
        <Link to="/projects">
          All projects <span aria-hidden="true">↗</span>
        </Link>
      </div>
      <div className="project-picker" role="group" aria-label="Choose a project">
        {featured.map((p) => (
          <button
            type="button"
            key={p.slug}
            className="themed-project"
            style={projectTheme(p.slug)}
            aria-pressed={p === project}
            onClick={() => setProject(p)}
          >
            {p.name}
          </button>
        ))}
      </div>
      <article
        className={"showcase themed-project " + project.slug}
        style={projectTheme(project.slug)}
      >
        <div className="story" aria-live="polite">
          <div className="eyebrow">{project.area}</div>
          <h3>{project.title}</h3>
          <p>{project.intro}</p>
          <div className="stack">{project.tools.join("  ·  ")}</div>
          <Link className="text-link" to={"/projects/" + project.slug}>
            Explore {project.name} <span aria-hidden="true">→</span>
          </Link>
        </div>
        <Demo slug={project.slug} />
      </article>
    </section>
  );
}
