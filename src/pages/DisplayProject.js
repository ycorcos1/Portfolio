// // src/pages/DisplayProject.js
import React, { useEffect, useMemo, useState } from "react";
import { useParams, useLocation, Link, Navigate } from "react-router-dom";
import CaseNotes from "../components/CaseNotes";
import CopyButton from "../components/CopyButton";
import { publications } from "../utils/publication";
import { projectTheme } from "../utils/projectTheme";
import { featured } from "../assets/data/Showcase";
import { Architecture, Demo } from "../components/Showcase";
import { ProjectList } from "../assets/data/ProjectList";
import { motion, AnimatePresence } from "framer-motion";

const parseSkills = (s) =>
  s
    ?.split(",")
    .map((x) => x.trim())
    .filter(Boolean) ?? [];

// ---------- Segmented Tabs ----------
function Tabs({ value, onChange }) {
  const items = [
    { key: "bio", label: "Project Bio" },
    { key: "media", label: "Media" },
  ];
  const activeIndex = items.findIndex((t) => t.key === value);

  return (
    <div className="relative inline-flex rounded-xl border border-white/10 bg-white/[0.04] p-1">
      <motion.span
        className="active-tab absolute top-1 bottom-1 rounded-lg"
        initial={false}
        animate={{ x: activeIndex * 112, width: 112 }}
        transition={{ type: "spring", stiffness: 420, damping: 35 }}
      />
      {items.map((t) => {
        const active = t.key === value;
        return (
          <button
            key={t.key}
            aria-pressed={active}
            onClick={() => onChange(t.key)}
            className={`relative z-[1] inline-flex items-center justify-center w-[112px] px-3 py-2 rounded-lg text-sm transition ${
              active ? "active-tab-label" : "text-text/80 hover:text-white"
            }`}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}

// ---------- External Link Buttons ----------
function PrimaryButton({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 rounded-xl2 bg-brand text-bg px-4 py-2 text-sm font-semibold hover:brightness-110 focus-visible:outline-none focus-visible:shadow-glow"
    >
      {children}
    </a>
  );
}
function GhostButton({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 rounded-xl2 border border-white/15 px-4 py-2 text-sm text-text hover:bg-white/5"
    >
      {children}
    </a>
  );
}

// ---------- Sub Tabs ----------
function SubTab({ label, count, active, onClick }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`px-3 py-1.5 rounded-lg text-xs border transition ${
        active ? "border-white/20 bg-white/[0.08]" : "border-white/10 hover:bg-white/5"
      }`}
    >
      {label} <span className="text-text/60">({count})</span>
    </button>
  );
}

// ---------- Lightbox ----------
function Lightbox({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const fn = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", fn);
    return () => document.removeEventListener("keydown", fn);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <div className="relative max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
          <button
            onClick={onClose}
            className="absolute -top-3 -right-3 z-[61] rounded-full bg-white text-black w-8 h-8 font-bold"
            aria-label="Close"
          >
            ×
          </button>

          <div className="rounded-xl2 overflow-hidden bg-black">
            {item.type === "video" ? (
              <video
                controls
                preload="metadata"
                className="w-full h-full max-h-[80vh] object-contain"
                src={item.src}
              />
            ) : (
              <img
                src={item.src}
                alt={item.alt || "media"}
                className="w-full h-full max-h-[80vh] object-contain"
              />
            )}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

// Detect videos by extension (.mp4, .webm, .ogg, .mov, .m4v).
function normalizeMedia(media) {
  const isVideoExt = (p = "") => /\.(mp4|webm|ogg|mov|m4v)$/i.test(p);
  return (media ?? []).map((m) => {
    if (typeof m === "string") {
      return { type: isVideoExt(m) ? "video" : "image", src: m };
    }
    if (m && typeof m === "object") {
      if (!m.type) {
        return { ...m, type: isVideoExt(m.src) ? "video" : "image" };
      }
      return m;
    }
    return m;
  });
}

// Simple titled list used for highlights, challenges, architecture, etc.
function InfoList({ title, items }) {
  if (!items || !items.length) return null;
  return (
    <div className="rounded-xl2 border border-white/10 bg-white/[0.03] p-5 h-full">
      <h3 className="text-sm font-semibold uppercase text-text/60 mb-2">{title}</h3>
      <ul className="space-y-2 text-text/90 text-sm leading-6">
        {items.map((t, i) => (
          <li key={i} className="pl-4 relative">
            <span className="absolute left-0 top-[0.65em] h-1 w-1 rounded-full bg-text/50" />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function DisplayProject() {
  const { slug } = useParams();
  const { state } = useLocation();
  const example = featured.find((p) => p.slug === slug);

  const project = useMemo(() => ProjectList.find((p) => p.slug === slug), [slug]);

  const [tab, setTab] = useState("bio"); // 'bio' | 'media'
  const [sub, setSub] = useState("all"); // 'all' | 'images' | 'videos'
  const [lightbox, setLightbox] = useState(null);

  if (!project) return <Navigate to="/projects" replace />;

  const skills = parseSkills(project.skills);
  const media = normalizeMedia(project.media);
  if (project.demo) media.unshift({ type: "video", external: true, src: project.demo });
  if (!media.length && project.image) media.push({ type: "image", src: project.image });
  const images = media.filter((m) => m.type === "image");
  const videos = media.filter((m) => m.type === "video");
  const summary = project.summary;
  const hasNewSections =
    (project.highlights && project.highlights.length) ||
    (project.challenges && project.challenges.length) ||
    (project.architecture && project.architecture.length) ||
    (project.nextSteps && project.nextSteps.length);

  const visible = sub === "images" ? images : sub === "videos" ? videos : media;

  return (
    <div className="pb-24 case-study themed-project" style={projectTheme(slug)}>
      <section className="mx-auto max-w-5xl px-4 pt-10 md:pt-16">
        <Link
          to={{ pathname: "/projects", search: state?.search || "" }}
          className="text-sm text-text/80 hover:text-white"
        >
          ← Back to Projects
        </Link>

        <div className="case-title">
          <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight">
            {project.name}
          </h1>
          <CopyButton
            label="Copy share link"
            value={
              window.location.origin +
              (publications ? publications + "/" + slug + ".html" : "/projects/" + slug)
            }
          />
        </div>

        {example && (
          <div className={"project-lab " + slug}>
            <div>
              <div className="eyebrow">Interactive sample</div>
              <Architecture project={example} />
            </div>
            <Demo slug={slug} />
          </div>
        )}

        {/* Problem / Solution / Impact */}
        {summary && (
          <div className="project-summary mt-4 grid gap-3 md:grid-cols-3">
            {summary.problem && (
              <div className="rounded-xl2 border border-white/10 bg-white/[0.03] p-4">
                <div className="text-xs uppercase text-text/60 mb-1">Problem</div>
                <p className="text-sm text-text/90 leading-6">{summary.problem}</p>
              </div>
            )}
            {summary.solution && (
              <div className="rounded-xl2 border border-white/10 bg-white/[0.03] p-4">
                <div className="text-xs uppercase text-text/60 mb-1">Solution</div>
                <p className="text-sm text-text/90 leading-6">{summary.solution}</p>
              </div>
            )}
            {summary.impact && (
              <div className="rounded-xl2 border border-white/10 bg-white/[0.03] p-4">
                <div className="text-xs uppercase text-text/60 mb-1">Impact</div>
                <p className="text-sm text-text/90 leading-6">{summary.impact}</p>
              </div>
            )}
          </div>
        )}

        {example && <CaseNotes project={example} />}
        {/* Tabs */}
        {media.length > 0 && (
          <div className="mt-6">
            <Tabs value={tab} onChange={setTab} />
          </div>
        )}

        {/* BIO TAB */}
        {tab === "bio" && (
          <div className="mt-6 space-y-6">
            {/* Links */}
            {(project.sourcecode || project.sourcecode2 || project.demo) && (
              <div className="flex flex-wrap gap-3">
                {project.sourcecode && (
                  <PrimaryButton href={project.sourcecode}>View Source</PrimaryButton>
                )}
                {project.sourcecode2 && (
                  <GhostButton href={project.sourcecode2}>
                    {project.sourcecode2_name || "Additional Source"}
                  </GhostButton>
                )}
                {project.demo && <GhostButton href={project.demo}>Demo Video</GhostButton>}
              </div>
            )}

            {/* Skills */}
            {skills.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {skills.map((s) => (
                  <span
                    key={s}
                    className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-text/90"
                  >
                    {s}
                  </span>
                ))}
              </div>
            )}

            {/* Structured sections if provided; fallback to original cards otherwise */}
            {hasNewSections ? (
              <div className="grid gap-6 md:grid-cols-2">
                <InfoList title="Highlights" items={project.highlights} />
                <InfoList title="Challenges & Trade-offs" items={project.challenges} />
                <InfoList title="Architecture" items={project.architecture} />
                <InfoList title="Next Steps" items={project.nextSteps} />
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-xl2 border border-white/10 bg-white/[0.03] p-5">
                  <h3 className="text-sm font-semibold uppercase text-text/60 mb-2">
                    Why I built it
                  </h3>
                  <p className="text-text/90">
                    {project.whyBuilt ||
                      "Context coming soon. I’ll add the motivation and problem statement for this project."}
                  </p>
                </div>
                <div className="rounded-xl2 border border-white/10 bg-white/[0.03] p-5">
                  <h3 className="text-sm font-semibold uppercase text-text/60 mb-2">What I did</h3>
                  <p className="text-text/90">
                    {project.whatIDid || "Implementation notes will appear here."}
                  </p>
                </div>
                <div className="rounded-xl2 border border-white/10 bg-white/[0.03] p-5 md:col-span-2">
                  <h3 className="text-sm font-semibold uppercase text-text/60 mb-2">What I used</h3>
                  <p className="text-text/90">
                    {project.whatIUsed || "See the project tools above."}
                  </p>
                </div>
              </div>
            )}

            {/* Long description */}
            {project.description && (
              <p className="text-text/90 leading-relaxed">{project.description}</p>
            )}
          </div>
        )}

        {/* MEDIA TAB */}
        {tab === "media" && (
          <div className="mt-6">
            {images.length > 0 && videos.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                <SubTab
                  label="All"
                  count={media.length}
                  active={sub === "all"}
                  onClick={() => setSub("all")}
                />
                <SubTab
                  label="Images"
                  count={images.length}
                  active={sub === "images"}
                  onClick={() => setSub("images")}
                />
                <SubTab
                  label="Videos"
                  count={videos.length}
                  active={sub === "videos"}
                  onClick={() => setSub("videos")}
                />
              </div>
            )}

            {/* Grid */}
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
              {visible.map((m, idx) =>
                m.external ? (
                  <a
                    key={m.src}
                    href={m.src}
                    target="_blank"
                    rel="noreferrer"
                    className="video-link"
                  >
                    <span aria-hidden="true">▶</span>Watch {project.name} demo ↗
                  </a>
                ) : (
                  <button
                    key={idx}
                    onClick={() => setLightbox(m)}
                    className="group overflow-hidden rounded-xl2 border border-white/10 bg-white/[0.03]"
                  >
                    {m.type === "video" ? (
                      <div className="relative aspect-video">
                        <video
                          className="w-full h-full object-cover"
                          src={m.src}
                          preload="metadata"
                          muted
                        />
                        <div className="absolute inset-0 grid place-items-center bg-black/30 opacity-0 group-hover:opacity-100 transition">
                          <span className="rounded-full bg-white/90 text-black text-xs px-2 py-1">
                            View
                          </span>
                        </div>
                      </div>
                    ) : (
                      <img
                        loading="lazy"
                        decoding="async"
                        src={m.src}
                        alt={m.alt || "media"}
                        className="w-full h-full object-cover aspect-video"
                      />
                    )}
                    {(m.caption || m.alt) && (
                      <div className="px-3 py-2 text-[11px] text-text/70 text-left">
                        {m.caption || m.alt}
                      </div>
                    )}
                  </button>
                )
              )}
            </div>
          </div>
        )}
      </section>

      <Lightbox item={lightbox} onClose={() => setLightbox(null)} />
    </div>
  );
}
