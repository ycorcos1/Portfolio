// src/pages/Confirmation.js
import React, { useEffect } from "react";
import { Link } from "react-router-dom";

export default function Confirmation() {
  useEffect(() => window.scrollTo({ top: 0 }), []);

  return (
    <section className="min-h-[calc(100vh-4rem)] grid place-items-center px-4 py-16">
      <div className="text-center max-w-xl">
        <h1 className="mt-6 font-display text-4xl md:text-5xl font-bold tracking-tight">
          Message sent!
        </h1>
        <p className="mt-3 text-text/80">
          Thanks for reaching out. I’ll get back to you as soon as I can.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/home"
            className="rounded-xl2 bg-brand text-bg px-5 py-3 text-sm font-semibold hover:brightness-110"
          >
            Return Home
          </Link>
          <Link
            to="/contact"
            className="rounded-xl2 border border-white/15 px-5 py-3 text-sm text-text hover:bg-white/5"
          >
            Send Another Message
          </Link>
        </div>
      </div>
    </section>
  );
}
