import React, { useId, useState } from "react";
import { Link } from "react-router-dom";

// Use brand marks when identifiable, initials elsewhere and a generic civic icon for Treasury.
function Mark({ role }) {
  if (role.slug === "gauntlet-ai")
    return (
      <svg viewBox="0 0 32 32" fill="white">
        <path d="M7 4h18v17l-9 7-9-7Z" />
      </svg>
    );
  if (role.slug === "perpetual")
    return (
      <svg viewBox="0 0 32 32">
        <circle cx="16" cy="16" r="16" fill="#ff5300" />
        <path
          d="M6 30l3-15a7.3 7.3 0 1 1 6 8"
          stroke="white"
          strokeWidth="4.2"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
    );
  if (role.company === "U.S. Department of the Treasury")
    return (
      <svg
        viewBox="0 0 32 32"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
        fill="none"
      >
        <path d="M3 11l13-7 13 7v2H3zM7 16v8m6-8v8m6-8v8m6-8v8M3 27h26" />
      </svg>
    );
  if (role.company.startsWith("Queens College")) return <span className="queens">Q</span>;
  return (
    { "ps-medical-systems": "PS", "pharos-laser-repair": "PL" }[role.slug] ||
    role.company
      .split(" ")
      .slice(0, 3)
      .map((word) => word[0])
      .join("")
  );
}

export default function RoleCard({ role, compact = false }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const Heading = compact ? "h3" : "h2";
  const heading = (
    <>
      <span className="employer-mark" aria-hidden="true" data-company={role.slug}>
        <Mark role={role} />
      </span>
      <span className="job-heading">
        <strong>{role.company}</strong>
        <span>{role.title}</span>
      </span>
      <span className="job-dates">
        {role.dates}
        {!compact && role.location && <span>{role.location}</span>}
      </span>
    </>
  );
  const [first, ...others] = role.highlights;
  return (
    <li>
      {first ? (
        <>
          <Heading>
            <button
              type="button"
              className="job-row"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpen(!open)}
            >
              {heading}
              <span aria-hidden="true" className="job-toggle" />
            </button>
          </Heading>
          <div className="job-body" id={panelId} hidden={!open}>
            <p>{first}</p>
            {!compact && others.length > 0 && (
              <ul>
                {others.map((text) => (
                  <li key={text}>{text}</li>
                ))}
              </ul>
            )}
            {role.tags.length > 0 && <div className="stack">{role.tags.join(" · ")}</div>}
            {role.expanded && (
              <Link className="text-link" to={"/experience/" + role.slug}>
                Read about {role.company} →
              </Link>
            )}
          </div>
        </>
      ) : (
        <Heading className="job-row">{heading}</Heading>
      )}
    </li>
  );
}
