import React, { useState } from "react";
import { Link } from "react-router-dom";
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
      <p>A name made of spaces leaves the label blank. Use “Guest” as a fallback.</p>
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
  return (
    <div className="mini-editor">
      <div className="preview-bar">
        <span>Letter draft</span>
        <span>Sample case</span>
      </div>
      <div className="letter" aria-live="polite">
        <strong>Reimbursement request</strong>
        <p>
          {brief
            ? "Please reimburse the $450 repair cost shown on the attached invoice."
            : "Our client paid $450 for repairs on March 12. We have enclosed a copy of the paid invoice and ask that you reimburse our client for the full amount."}
        </p>
      </div>
      <div className="demo-foot">
        <span>{brief ? "Revision 2" : "Original"}</span>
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
        <output aria-live="polite">{asked ? "Request drafted" : "Needs review"}</output>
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

export function Architecture({ project }) {
  const [step, setStep] = useState(0);
  return (
    <section className="flow">
      <h2>How it works</h2>
      <div>
        {project.flow.map(([name], index) => (
          <React.Fragment key={name}>
            {index > 0 && <span aria-hidden="true">→</span>}
            <button type="button" aria-pressed={index === step} onClick={() => setStep(index)}>
              {name}
            </button>
          </React.Fragment>
        ))}
      </div>
      <p aria-live="polite">{project.flow[step][1]}</p>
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
            aria-pressed={p === project}
            onClick={() => setProject(p)}
          >
            {p.name}
          </button>
        ))}
      </div>
      <article className={"showcase " + project.slug}>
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
