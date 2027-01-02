import Network from "../components/Network";
import SecretTitle from "../components/SecretTitle";
import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { toggleRetro } from "../utils/theme";
import profileImg from "../assets/images/etc/YahavCorcos_CoverPhoto.jpg";
import { HomepageAbstract } from "../assets/data/HomepageAbstract";
import { ExperienceList } from "../assets/data/ExperienceList";
import RoleCard from "../components/RoleCard";
import { resumePDF } from "../utils/publication";
import Questions from "../components/Questions";
import Showcase from "../components/Showcase";
import SkillsBand from "../components/SkillsBand";

function Portrait() {
  const timer = useRef(null);
  const lastTap = useRef(null);
  function cancel() {
    clearTimeout(timer.current);
    timer.current = null;
  }
  useEffect(() => {
    window.addEventListener("blur", cancel);
    return () => {
      cancel();
      window.removeEventListener("blur", cancel);
    };
  }, []);
  function hold(event) {
    if (event.button > 0 || (event.pointerType && !event.isPrimary)) return;
    cancel();
    timer.current = setTimeout(
      () => {
        timer.current = null;
        lastTap.current = null;
        toggleRetro();
      },
      event.pointerType === "touch" ? 1100 : 3000
    );
  }
  function release(event) {
    if (timer.current === null || (event.pointerType && !event.isPrimary)) return;
    cancel();
    const now = performance.now();
    if (lastTap.current !== null && now - lastTap.current < 500) {
      lastTap.current = null;
      toggleRetro();
    } else {
      lastTap.current = now;
    }
  }
  return (
    <button
      type="button"
      aria-label="Yahav Corcos. Double tap or hold for retro mode"
      className="portrait"
      onContextMenu={(event) => event.preventDefault()}
      onKeyDown={(event) => {
        if (event.key !== "Enter") return;
        event.preventDefault();
        if (!event.repeat) toggleRetro();
      }}
      onClick={(event) => {
        // Space and assistive technology also activate a button without a pointer.
        if (event.detail === 0) toggleRetro();
      }}
      onPointerDown={hold}
      onPointerUp={release}
      onPointerLeave={cancel}
      onPointerCancel={cancel}
    >
      <span className="orbit" />
      <span className="arcade-tag" aria-hidden="true">
        1P
      </span>
      <img src={profileImg} alt="" width="300" height="300" draggable="false" />
    </button>
  );
}

export default function Home() {
  function glow(e) {
    if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const el = e.currentTarget;
    el.style.setProperty("--x", e.clientX - el.getBoundingClientRect().left + "px");
    el.style.setProperty("--y", e.clientY - el.getBoundingClientRect().top + "px");
  }
  return (
    <>
      <section className="hero" onPointerMove={glow}>
        <Network />
        <div className="arcade-sky" aria-hidden="true" />
        <div className="wrap hero-inner">
          <div className="intro">
            <div className="arcade-hud" aria-hidden="true">
              PLAYER 01 <i />
              <i />
              <i />
            </div>
            <div className="eyebrow location">New York City</div>
            <SecretTitle />
            <p className="role">
              AI Engineer <span>&amp;</span> Software Developer
            </p>
            <p className="bio">{HomepageAbstract}</p>
            <div className="actions">
              <Link className="action primary" to="/projects">
                View Projects <span aria-hidden="true">↗</span>
              </Link>
              <Link className="action" to="/contact">
                Contact Me
              </Link>
            </div>
            <div className="socials">
              {resumePDF ? (
                <a href={resumePDF} download>
                  Résumé ↓
                </a>
              ) : (
                <Link to="/resume">Résumé →</Link>
              )}
              <a href="https://github.com/ycorcos1" target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a href="https://linkedin.com/in/yahav-corcos" target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
            </div>
          </div>
          <Portrait />
        </div>
      </section>
      <Showcase />
      <section className="wrap home-jobs">
        <div className="section-row">
          <h2>Experience</h2>
          <Link to="/experience">Full timeline ↗</Link>
        </div>
        <ul className="career">
          {ExperienceList.slice(0, 3).map((role) => (
            <RoleCard
              key={role.slug || [role.company, role.title, role.dates].join("|")}
              role={role}
              compact
            />
          ))}
        </ul>
      </section>
      <SkillsBand />
      <Questions />
      <div className="wrap closing">
        <h2>Have a project in mind?</h2>
        <Link to="/contact" className="action primary">
          Get in touch ↗
        </Link>
      </div>
    </>
  );
}
