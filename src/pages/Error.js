import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
export default function Error() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  return (
    <section className="wrap page missing">
      <div className="eyebrow">404 · Page not found</div>
      <h1>Lost the thread?</h1>
      <p>Try a project name or technology to pick it back up.</p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          navigate("/projects?q=" + encodeURIComponent(query.trim()));
        }}
      >
        <input
          className="filter"
          aria-label="Find a project"
          placeholder="Try Python or CodeSensei"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="action primary">Search projects</button>
      </form>
      <Link className="text-link" to="/">
        ← Back home
      </Link>
    </section>
  );
}
