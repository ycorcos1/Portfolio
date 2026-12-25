import React from "react";
import { Link } from "react-router-dom";

export default function RoleCard({ role }) {
  const extra = role.highlights.slice(1);
  return (
    <li>
      <div className="job-dates">
        {role.dates}
        <br />
        {role.location}
      </div>
      <div>
        <h2>{role.company || role.title}</h2>
        {role.company && <h3>{role.title}</h3>}
        {role.highlights[0] && <p>{role.highlights[0]}</p>}
        {extra.length > 0 && (
          <details>
            <summary>Contributions &amp; tools</summary>
            <ul>
              {extra.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
            <div className="stack">{role.tags.join(" · ")}</div>
          </details>
        )}
        {role.expanded && (
          <Link className="text-link" to={"/experience/" + role.slug}>
            Read about {role.company} →
          </Link>
        )}
      </div>
    </li>
  );
}
