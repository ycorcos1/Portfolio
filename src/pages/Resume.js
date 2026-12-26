import React from "react";
import { Link } from "react-router-dom";
import { ExperienceList } from "../assets/data/ExperienceList";
import { featured } from "../assets/data/Showcase";
import { email, resumePDF } from "../utils/publication";
import { skills } from "../assets/data/Skills";

export default function Resume() {
  const roles = ExperienceList.filter((r) => !r.company.startsWith("Queens College"));
  return (
    <article className="wrap page resume">
      <div className="section-row">
        <h1>Yahav Corcos</h1>
        <div className="resume-actions">
          {resumePDF && (
            <a className="action primary" href={resumePDF} download>
              Download PDF ↓
            </a>
          )}
          <button className="action" type="button" onClick={() => window.print()}>
            Print / Save PDF
          </button>
        </div>
      </div>
      <p>AI Engineer &amp; Full-Stack Developer · New York City</p>
      <div className="socials">
        <a href={"mailto:" + email}>{email}</a>
        <a href="https://www.yahavcorcos.com">yahavcorcos.com</a>
        <a href="https://github.com/ycorcos1">github.com/ycorcos1</a>
        <a href="https://linkedin.com/in/yahav-corcos">linkedin.com/in/yahav-corcos</a>
      </div>
      <h2>Selected experience</h2>
      {roles.map((role) => (
        <section key={role.slug || [role.company, role.title, role.dates].join("|")}>
          <div className="job-line">
            <h3>
              {role.title}
              {role.company && " · " + role.company}
            </h3>
            <p className="dates">{role.dates}</p>
          </div>
          {role.highlights[0] && <p>{role.highlights[0]}</p>}
        </section>
      ))}
      <h2>Projects</h2>
      {featured.map((project) => (
        <p key={project.slug}>
          <Link to={"/projects/" + project.slug}>{project.name}</Link> · {project.title} (
          {project.tools.join(", ")})
        </p>
      ))}
      <h2>Skills</h2>
      <p>{Object.values(skills.categories).flat().join(" · ")}</p>
      <h2>Education</h2>
      <p>Queens College, CUNY · B.A. in Computer Science · 2023</p>
    </article>
  );
}
