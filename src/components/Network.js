import React, { useRef, useEffect } from "react";

export default function Network() {
  const canvas = useRef(null);
  useEffect(() => {
    const el = canvas.current,
      hero = el.parentElement,
      ctx = el.getContext("2d");
    if (!ctx) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width,
      height,
      nodes = [],
      pointer = null,
      frame,
      last = 0,
      visible = true;
    function size() {
      width = hero.clientWidth;
      height = hero.clientHeight;
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      el.width = width * scale;
      el.height = height * scale;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      nodes = Array.from({ length: Math.min(76, Math.ceil(width / 16)) }, (_, i) => ({
        x: ((i * 0.618) % 1) * width,
        y: ((i * 0.2718) % 1) * height,
      }));
      restart();
    }
    function draw(t) {
      if (!visible || document.hidden) return;
      if (t - last > 40 || !last) {
        last = t;
        ctx.clearRect(0, 0, width, height);
        ctx.fillStyle = ctx.strokeStyle = getComputedStyle(el).color;
        const range = width < 750 ? 110 : 152;
        const points = nodes.map(({ x, y }, i) => ({
          x: x + 18 * Math.sin(t / 3100 + i),
          y: y + 21 * Math.cos(t / 2500 + i * 2),
        }));
        if (pointer && !preference.matches) points.push(pointer);
        points.forEach((p, i) => {
          for (let j = 0; j < i; j++) {
            const q = points[j],
              dist = Math.hypot(p.x - q.x, p.y - q.y);
            if (dist > range) continue;
            ctx.globalAlpha = (1 - dist / range) * (p === pointer ? 0.95 : 0.45);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
          ctx.globalAlpha = 0.7;
          ctx.beginPath();
          ctx.arc(p.x, p.y, i % 5 === 0 ? 2.8 : 1.65, 0, Math.PI * 2);
          ctx.fill();
        });
      }
      if (!preference.matches) frame = requestAnimationFrame(draw);
    }
    function restart() {
      cancelAnimationFrame(frame);
      last = 0;
      draw(0);
    }
    function move(e) {
      const r = el.getBoundingClientRect();
      pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
    }
    function leave() {
      pointer = null;
    }
    const theme = new MutationObserver(restart);
    theme.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    const resize = new ResizeObserver(size);
    resize.observe(hero);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      restart();
    });
    observer.observe(el);
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", leave);
    document.addEventListener("visibilitychange", restart);
    preference.addEventListener("change", restart);
    return () => {
      theme.disconnect();
      resize.disconnect();
      observer.disconnect();
      cancelAnimationFrame(frame);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", restart);
      preference.removeEventListener("change", restart);
    };
  }, []);
  return <canvas className="neural" ref={canvas} aria-hidden="true" />;
}
