import React from "react";
import { skills } from "../assets/data/Skills";

export default function SkillsBand() {
  return (
    <section className="wrap skills">
      <h2>Technical skills</h2>
      <div className="skill-groups">
        {Object.entries(skills.categories).map(([category, tools]) => (
          <div key={category}>
            <h3>{category}</h3>
            <p>{tools.join(" · ")}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
