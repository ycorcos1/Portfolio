// src/pages/Contact.js
import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { email } from "../utils/publication";
import CopyButton from "../components/CopyButton";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const configured = Boolean(
    process.env.REACT_APP_EMAILJS_SERVICE_ID &&
    process.env.REACT_APP_EMAILJS_TEMPLATE_ID &&
    process.env.REACT_APP_EMAILJS_PUBLIC_KEY,
  );
  const formRef = useRef(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validate = (data) => {
    const e = {};
    if (!data.name.trim()) e.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
      e.email = "Please enter a valid email address.";
    if (!data.message.trim()) e.message = "Please enter a message.";
    if (data.company?.trim()) e.form = "Spam detected.";
    return e;
  };

  const sendEmail = async (ev) => {
    ev.preventDefault();
    const form = formRef.current;
    const data = {
      name: form.elements.namedItem("name").value,
      email: form.elements.namedItem("email").value,
      message: form.elements.namedItem("message").value,
      company: form.elements.namedItem("company").value,
    };

    const e = validate(data);
    setErrors(e);
    if (Object.keys(e).length) return;

    try {
      setIsLoading(true);
      await emailjs.sendForm(
        process.env.REACT_APP_EMAILJS_SERVICE_ID,
        process.env.REACT_APP_EMAILJS_TEMPLATE_ID,
        form,
        process.env.REACT_APP_EMAILJS_PUBLIC_KEY,
      );
      form.reset();
      navigate("/contact/confirmation");
    } catch (err) {
      console.error("EmailJS error:", err);
      setErrors({ form: "Something went wrong. Please try again." });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="pb-24">
      <section className="mx-auto max-w-2xl px-4 pt-16 md:pt-24">
        <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight">Contact Me</h1>
        <p className="mt-3 text-text/80">Have a question about my work or a project in mind?</p>

        <div className="contact-card">
          <div>
            <div className="eyebrow">Email</div>
            <a className="email-address" href={"mailto:" + email}>
              {email}
            </a>
          </div>
          <CopyButton value={email} label="Copy email" />
        </div>
        <div className="actions">
          <a className="action primary" href={"mailto:" + email}>
            Email me ↗
          </a>
          <a
            className="action"
            href="https://linkedin.com/in/yahav-corcos"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
        </div>

        {/* Status / errors */}
        {errors.form && (
          <div className="mt-4 rounded-xl2 border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-sm text-rose-200">
            {errors.form}
          </div>
        )}

        {configured && (
          <form ref={formRef} onSubmit={sendEmail} noValidate className="mt-8 space-y-4">
            {/* honeypot */}
            <input type="text" name="company" className="hidden" tabIndex={-1} autoComplete="off" />

            <div>
              <label htmlFor="name" className="block text-sm text-text/80 mb-1">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "name-error" : undefined}
                className="w-full rounded-xl2 border border-white/10 bg-white/[0.03] px-4 py-3 text-sm outline-none focus:border-brand/50 focus:shadow-glow"
                placeholder="Full name"
                required
              />
              {errors.name && (
                <p id="name-error" className="mt-1 text-xs text-rose-300">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm text-text/80 mb-1">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
                className="w-full rounded-xl2 border border-white/10 bg-white/[0.03] px-4 py-3 text-sm outline-none focus:border-brand/50 focus:shadow-glow"
                placeholder="you@example.com"
                required
              />
              {errors.email && (
                <p id="email-error" className="mt-1 text-xs text-rose-300">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="message" className="block text-sm text-text/80 mb-1">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "message-error" : undefined}
                className="w-full rounded-xl2 border border-white/10 bg-white/[0.03] px-4 py-3 text-sm outline-none focus:border-brand/50 focus:shadow-glow resize-y"
                placeholder="Your message"
                required
              />
              {errors.message && (
                <p id="message-error" className="mt-1 text-xs text-rose-300">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="inline-flex items-center gap-2 rounded-xl2 bg-brand text-bg px-5 py-3 text-sm font-semibold shadow-soft hover:brightness-110 disabled:opacity-70"
              >
                {isLoading && (
                  <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                    />
                  </svg>
                )}
                {isLoading ? "Submitting..." : "Submit"}
              </button>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}
