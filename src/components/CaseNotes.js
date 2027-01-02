import React from "react";
const decisions = {
  codesensei: [
    "What if the code moves?",
    "A line number is cheap to store, but a single edit can disconnect a comment from the code it describes. CodeSensei tracks the selection and flags approximate matches so the developer can check the anchor before applying a patch.",
    "Patch safety",
    "Measure how often a patch still targets the intended selection after insertions, deletions and renames.",
    "Compare anchor accuracy with a line-number baseline.",
  ],
  "steno-ai": [
    "Who controls the final draft?",
    "Free-form generation makes it easy to start a letter, but hard to keep the firm’s structure. StenoAI starts from the selected template, then hands the draft to collaborators in a shared editor.",
    "Draft fidelity",
    "Compare names, dates and dollar amounts in each draft against a set of synthetic case files.",
    "Track factual errors separately from edits to tone.",
  ],
  intellicheck: [
    "When should a reviewer step in?",
    "A single score makes a queue easy to sort, but can hide why a check failed. IntelliCheck pairs rules and model analysis with evidence so a reviewer can investigate a flag before making a decision.",
    "Review quality",
    "Compare flags against reviewed examples and measure false positives alongside missed risks.",
    "Break down results by rule and document type.",
  ],
};
export default function CaseNotes({ project }) {
  const [title, decision, metric, plan, goal] = decisions[project.slug] || [];
  if (!title) return null;
  return (
    <section className="case-notes">
      <div>
        <span className="eyebrow">Engineering decision</span>
        <h2>{title}</h2>
        <p>{decision}</p>
      </div>
      <div>
        <span className="eyebrow">Proposed benchmark</span>
        <h2>{metric}</h2>
        <p>
          {plan} {goal}
        </p>
      </div>
    </section>
  );
}
