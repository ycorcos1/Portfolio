import React from "react";
import { Link } from "react-router-dom";
import { ExperienceList } from "../assets/data/ExperienceList";
import RoleCard from "../components/RoleCard";

export default function Experience() {
  return (
    <section className="wrap page">
      <div className="section-row">
        <h1>Experience</h1>
        <Link to="/resume">Printable résumé ↗</Link>
      </div>
      <ul className="career">
        {ExperienceList.map((role) => (
          <RoleCard
            key={role.slug || [role.company, role.title, role.dates].join("|")}
            role={role}
          />
        ))}
      </ul>
    </section>
  );
}
