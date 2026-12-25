import React from "react";
import { Link } from "react-router-dom";

// Curated answers stay local. No user input or usage data leaves the page.
const topics = [
  [
    "How does CodeSensei keep a review attached to changing code?",
    "A line number alone stops working after edits. CodeSensei tracks the selected block as the file changes and flags approximate matches so the reviewer can check the context.",
    "/projects/codesensei",
    "See the code review example",
  ],
  [
    "What have you built on AWS?",
    "In StenoAI, case documents go to S3, a service uses Amazon Bedrock to draft a letter, and a collaborative editor lets people refine it. In CodeSensei, Lambda handles requests between the editor and Bedrock.",
    "/projects/steno-ai",
    "Explore the document workflow",
  ],
  [
    "How do you measure the impact of automation?",
    "At Perpetual, I built 80–100 automated tests for FS Investments and integrated them into Azure DevOps. Regression testing went from hours to minutes.",
    "/experience/perpetual",
    "Read about release testing",
  ],
];

export default function Questions() {
  return (
    <section className="wrap questions">
      <h2>Engineering Q&amp;A</h2>
      {topics.map(([question, answer, path, label]) => (
        <details key={question}>
          <summary>{question}</summary>
          <p>{answer}</p>
          <Link className="text-link" to={path}>
            {label} →
          </Link>
        </details>
      ))}
    </section>
  );
}
