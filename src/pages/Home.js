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
  const timer = useRef();
  const cancel = () => clearTimeout(timer.current);
  useEffect(() => () => clearTimeout(timer.current), []);
  function hold() {
    cancel();
    timer.current = setTimeout(toggleRetro, 3000);
  }
  return (
    <div
      className="portrait"
      onPointerDown={hold}
      onPointerUp={cancel}
      onPointerLeave={cancel}
      onPointerCancel={cancel}
    >
      <div className="orbit" />
      <img src={profileImg} alt="Yahav Corcos" width="300" height="300" draggable="false" />
    </div>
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
        <div className="wrap hero-inner">
          <div className="intro">
            <div className="eyebrow location">New York City</div>
            <h1>
              Yahav Corcos<span>.</span>
            </h1>
            <p className="role">
              AI Engineer <span>&amp;</span> Full-Stack Developer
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
