import React, { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import PortfolioSearch from "./PortfolioSearch";

const pages = [
  ["/", "Home"],
  ["/projects", "Projects"],
  ["/experience", "Experience"],
  ["/about", "About"],
  ["/contact", "Contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  return (
    <header className="site-header">
      <nav
        className="wrap top-nav"
        aria-label="Main"
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
        }}
      >
        <NavLink
          className="wordmark"
          to="/"
          aria-label="Yahav Corcos homepage"
          onClick={() => setOpen(false)}
        >
          <svg
            width="43"
            height="32"
            viewBox="0 0 46 32"
            fill="none"
            stroke="currentColor"
            strokeWidth="5"
            aria-hidden="true"
          >
            <path d="M3 4 13 17 23 4M13 16V29" />
            <path stroke="var(--blue)" d="M43 8a12 12 0 1 0 0 16" />
          </svg>
        </NavLink>
        <div className={"nav-links" + (open ? " expanded" : "")} id="main-links">
          {pages.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === "/"} onClick={() => setOpen(false)}>
              {label}
            </NavLink>
          ))}
        </div>
        <div className="tools">
          <PortfolioSearch />
          <button
            className="icon-button theme-switch"
            type="button"
            aria-label="Switch color theme"
            title="Switch color theme"
            onClick={() => {
              const theme = document.body.classList.toggle("light") ? "light" : "dark";
              document.body.classList.remove("theme-retro");
              try {
                localStorage.setItem("yc-color", theme);
              } catch {}
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5" />
            </svg>
          </button>
          <button
            type="button"
            className="icon-button menu-button"
            aria-controls="main-links"
            aria-expanded={open}
            aria-label="Toggle menu"
            onClick={() => setOpen(!open)}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d={open ? "M4 4l16 16M4 20 20 4" : "M3 6h18M3 12h18M3 18h18"} />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
}
