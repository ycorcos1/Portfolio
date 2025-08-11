// src/pages/Error.js
import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Error() {
  useEffect(() => window.scrollTo({ top: 0 }), []);
  const navigate = useNavigate();

  return (
    <section className="min-h-[calc(100vh-4rem)] grid place-items-center px-4 py-16">
      <div className="text-center max-w-md">
        <h1 className="mt-6 font-display text-5xl font-bold tracking-tight">
          404
        </h1>
        <p className="mt-2 text-lg text-text/80">Page not found</p>
        <p className="mt-1 text-sm text-text/60">
          The page you’re looking for doesn’t exist or has moved.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/home"
            className="rounded-xl2 bg-brand text-bg px-5 py-3 text-sm font-semibold hover:brightness-110"
          >
            Go Home
          </Link>
          <button
            onClick={() => navigate(-1)}
            className="rounded-xl2 border border-white/15 px-5 py-3 text-sm text-text hover:bg-white/5"
          >
            Go Back
          </button>
          <Link
            to="/contact"
            className="rounded-xl2 border border-white/15 px-5 py-3 text-sm text-text hover:bg-white/5"
          >
            Contact Me
          </Link>
        </div>
      </div>
    </section>
  );
}
