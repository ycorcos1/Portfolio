import React from "react";
import { Link } from "react-router-dom";
import { projectTheme } from "../utils/projectTheme";
import { featured } from "../assets/data/Showcase";

function Preview({ project }) {
  const feature = featured.find((item) => item.slug === project.slug);
  if (feature) {
    return (
      <div className={"tile-preview " + project.slug} aria-hidden="true">
        <div>
          <span>{feature.area}</span>
          {project.slug === "codesensei" && (
            <pre>
              <s>− return name.trim()</s>
              <br />+ return name.trim() || 'Guest'
            </pre>
          )}
          {project.slug === "steno-ai" && (
            <div className="paper">
              Reimbursement request
              <hr />
              <hr />
              <hr />
            </div>
          )}
          {project.slug === "intellicheck" && (
            <div className="records">
              Company record <span>✓</span>
              <br />
              Domain match <span>✓</span>
              <br />
              Address <span>Review</span>
            </div>
          )}
        </div>
      </div>
    );
  }
  // Prefer the designed cover over a blank start screen.
  if (project.cover && ["liveball", "dreamweaver-ai-mvp"].includes(project.slug))
    return (
      <img
        decoding="async"
        onLoad={(event) => event.currentTarget.classList.add("decoded")}
        className="tile-photo"
        src={project.cover}
        loading="lazy"
        alt=""
      />
    );
  const image = project.media?.find((m) => m.type === "image" && !m.alt.includes("pass"));
  if (image)
    return (
      <img
        decoding="async"
        onLoad={(event) => event.currentTarget.classList.add("decoded")}
        className="tile-photo"
        src={image.src}
        loading="lazy"
        alt={image.alt}
      />
    );
  if (project.cover)
    return (
      <img
        decoding="async"
        onLoad={(event) => event.currentTarget.classList.add("decoded")}
        className="tile-photo"
        src={project.cover}
        loading="lazy"
        alt=""
      />
    );
  return null;
}

function tilt(event) {
  if (
    event.pointerType !== "mouse" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  const node = event.currentTarget,
    rect = node.getBoundingClientRect();
  node.style.setProperty("--tilt-x", (0.5 - (event.clientY - rect.top) / rect.height) * 6 + "deg");
  node.style.setProperty("--tilt-y", ((event.clientX - rect.left) / rect.width - 0.5) * 6 + "deg");
}
export default function Project({ project, search }) {
  const feature = featured.find((p) => p.slug === project.slug);
  return (
    <Link
      to={"/projects/" + project.slug}
      state={{ search }}
      className="project-tile themed-project"
      onPointerMove={tilt}
      style={projectTheme(project.slug)}
    >
      <Preview project={project} />
      <div>
        <h2>
          {project.name}
          <span aria-hidden="true">↗</span>
        </h2>
        <p>{feature?.intro || project.description}</p>
        <div className="stack">
          {(feature?.tools || project.skills.split(",").slice(0, 3)).join(" · ")}
        </div>
      </div>
    </Link>
  );
}
