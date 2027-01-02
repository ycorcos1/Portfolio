import React, { useEffect, useState } from "react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const progress = document.querySelector(".reading-progress");
    const update = () => {
      setVisible(window.scrollY > 560);
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      const fraction = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0;
      if (progress) progress.style.transform = "scaleX(" + fraction + ")";
    };
    const observer = new ResizeObserver(update);
    observer.observe(document.getElementById("main"));
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    visible && (
      <button
        type="button"
        className="back-top"
        aria-label="Back to top"
        onClick={() => {
          const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
          document.getElementById("main").focus({ preventScroll: true });
        }}
      >
        ↑
      </button>
    )
  );
}
