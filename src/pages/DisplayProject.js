// // src/pages/DisplayProject.js
import React, { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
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
        className="absolute top-1 bottom-1 rounded-lg bg-white text-black"
        initial={false}
        animate={{ x: activeIndex * 116, width: 112 }}
        transition={{ type: "spring", stiffness: 420, damping: 35 }}
      />
      {items.map((t) => {
        const active = t.key === value;
        return (
          <button
            key={t.key}
            onClick={() => onChange(t.key)}
            className={`relative z-[1] inline-flex items-center justify-center w-[112px] px-3 py-2 rounded-lg text-sm transition ${
              active ? "text-black" : "text-text/80 hover:text-white"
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
      className={`px-3 py-1.5 rounded-lg text-xs border transition ${
        active
          ? "border-white/20 bg-white/[0.08]"
          : "border-white/10 hover:bg-white/5"
      }`}
    >
      {label} <span className="text-text/60">({count})</span>
    </button>
  );
}

// ---------- Lightbox ----------
function Lightbox({ item, onClose }) {
  useEffect(() => {
    const fn = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", fn);
    return () => document.removeEventListener("keydown", fn);
  }, [onClose]);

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
        <div
          className="relative max-w-5xl w-full"
          onClick={(e) => e.stopPropagation()}
        >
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

export default function DisplayProject() {
  useEffect(() => window.scrollTo({ top: 0 }), []);
  const { slug } = useParams();
  const navigate = useNavigate();

  const project = useMemo(
    () => ProjectList.find((p) => p.slug === slug),
    [slug]
  );

  const [tab, setTab] = useState("bio"); // 'bio' | 'media'
  const [sub, setSub] = useState("all"); // 'all' | 'images' | 'videos'
  const [lightbox, setLightbox] = useState(null);

  if (!project) {
    navigate("/projects");
    return null;
  }

  const skills = parseSkills(project.skills);
  const media = normalizeMedia(project.media);
  const images = media.filter((m) => m.type === "image");
  const videos = media.filter((m) => m.type === "video");

  // Show fallback ONLY on "All" when the project has zero media.
  const fallback =
    !media.length && project.image
      ? [{ type: "image", src: project.image }]
      : [];

  const visible =
    sub === "images"
      ? images
      : sub === "videos"
      ? videos
      : media.length
      ? media
      : fallback;

  return (
    <div className="pb-24">
      <section className="mx-auto max-w-5xl px-4 pt-16 md:pt-24">
        <button
          onClick={() => navigate("/projects")}
          className="text-sm text-text/80 hover:text-white"
        >
          ← Back to Projects
        </button>

        <h1 className="mt-3 font-display text-3xl md:text-4xl font-bold tracking-tight">
          {project.name}
        </h1>

        {/* Tabs */}
        <div className="mt-6">
          <Tabs value={tab} onChange={setTab} />
        </div>

        {/* BIO TAB */}
        {tab === "bio" && (
          <div className="mt-6 space-y-6">
            {/* Links */}
            <div className="flex flex-wrap gap-3">
              {project.sourcecode && (
                <PrimaryButton href={project.sourcecode}>
                  View Source
                </PrimaryButton>
              )}
              {project.sourcecode2 && (
                <GhostButton href={project.sourcecode2}>
                  {project.sourcecode2_name || "Additional Source"}
                </GhostButton>
              )}
              {project.website && (
                <GhostButton href={project.website}>Live Site</GhostButton>
              )}
            </div>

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

            {/* Bio sections (data-driven) */}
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
                <h3 className="text-sm font-semibold uppercase text-text/60 mb-2">
                  What I did
                </h3>
                <p className="text-text/90">
                  {project.whatIDid ||
                    "Details coming soon—features, architecture choices, and my specific contributions."}
                </p>
              </div>
              <div className="rounded-xl2 border border-white/10 bg-white/[0.03] p-5 md:col-span-2">
                <h3 className="text-sm font-semibold uppercase text-text/60 mb-2">
                  What I used
                </h3>
                <p className="text-text/90">
                  {project.whatIUsed ||
                    "Tech stack, tools, services, and trade-offs to be filled in."}
                </p>
              </div>
            </div>

            {/* Long description */}
            {project.description && (
              <p className="text-text/90 leading-relaxed">
                {project.description}
              </p>
            )}
          </div>
        )}

        {/* MEDIA TAB */}
        {tab === "media" && (
          <div className="mt-6">
            {/* Sub-tabs */}
            <div className="flex flex-wrap gap-2 mb-4">
              <SubTab
                label="All"
                count={(media.length ? media : fallback).length}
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

            {/* Grid */}
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
              {visible.map((m, idx) => (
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
                      src={m.src}
                      alt={m.alt || "media"}
                      className="w-full h-full object-cover aspect-video"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      <Lightbox item={lightbox} onClose={() => setLightbox(null)} />
    </div>
  );
}
