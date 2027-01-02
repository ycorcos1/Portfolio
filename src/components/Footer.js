// src/components/Footer.js
import React from "react";
import { publications } from "../utils/publication";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-0 border-t border-white/5">
      <div className="mx-auto max-w-6xl px-4 py-10 text-center text-sm text-text/70">
        {/* Navbar links above social links */}
        <div className="flex flex-wrap justify-center gap-3 mb-4">
          <Link to="/about" className="hover:text-white">
            About
          </Link>
          <span>·</span>
          <Link to="/experience" className="hover:text-white">
            Experience
          </Link>
          <span>·</span>
          <Link to="/projects" className="hover:text-white">
            Projects
          </Link>
          <span>·</span>
          <Link to="/contact" className="hover:text-white">
            Contact
          </Link>
        </div>

        {/* Social links below navbar links */}
        <div className="flex justify-center gap-5 mb-4">
          <a
            className="hover:text-white"
            href="https://github.com/ycorcos1"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            className="hover:text-white"
            href="https://linkedin.com/in/yahav-corcos"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
        {publications && (
          <a
            className="offline-link"
            href={publications + "/portfolio.html"}
            download="Yahav-Corcos-Portfolio.html"
          >
            Save offline copy ↓
          </a>
        )}
        <p>
          © {new Date().getFullYear()} yahavcorcos.com · Designed by{" "}
          <span className="text-white">Yahav Corcos</span>
        </p>
      </div>
    </footer>
  );
}
