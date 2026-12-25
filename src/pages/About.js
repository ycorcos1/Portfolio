import React from "react";
import { Link } from "react-router-dom";
import { Abstract } from "../assets/data/Abstract";
import { CertificateList } from "../assets/data/CertificateList";
import degreePDF from "../assets/images/etc/degree.pdf";
import SkillsBand from "../components/SkillsBand";

export default function About() {
  return (
    <>
      <section className="wrap page">
        <h1>About me</h1>
        <div className="about-grid">
          <div>
            {Abstract.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <Link to="/experience" className="text-link">
              My experience →
            </Link>
          </div>
          <aside>
            <h2>Education &amp; credentials</h2>
            <p>
              <strong>Queens College, CUNY</strong>
              <br />
              B.A. in Computer Science · 2023
            </p>
            <a className="text-link" href={degreePDF} target="_blank" rel="noreferrer">
              View degree ↗
            </a>
            {CertificateList.filter((c) => c.status === "completed").map((c) => (
              <div className="credential" key={c.name}>
                <img src={c.badge} loading="lazy" width="68" height="68" alt="" />
                <div>
                  {c.name}
                  <br />
                  {c.verifyUrl ? (
                    <a href={c.verifyUrl} target="_blank" rel="noreferrer" className="text-link">
                      {c.issued ? "Issued " + c.issued : "View credential"} ↗
                    </a>
                  ) : (
                    c.issued && <span>Issued {c.issued}</span>
                  )}
                </div>
              </div>
            ))}
          </aside>
        </div>
      </section>
      <SkillsBand />
    </>
  );
}
