import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Game from "./Game";
import { featured } from "../assets/data/Showcase";

const modes = ["Digital rain", "Gravity", "Party", "Terminal", "Spot the Bug", "Pair the Stack"];
const icons = ["01", "↓", "✦", ">_", "{}", "◆"];
function Effects({ mode }) {
  const canvas = useRef(null);
  useEffect(() => {
    const el = canvas.current,
      ctx = el.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let w,
      h,
      frame,
      particles = [],
      last = 0;
    function resize() {
      w = el.width = window.innerWidth;
      h = el.height = window.innerHeight;
      particles = Array.from({ length: mode === "Party" ? 100 : Math.ceil(w / 19) }, (_, i) => ({
        x: mode === "Party" ? Math.random() * w : 19 * i,
        y: Math.random() * h,
        speed: 40 + Math.random() * 105,
        phase: i * 17,
      }));
    }
    function draw(now) {
      const dt = Math.min(0.05, (now - last) / 1000);
      if (dt > 0.032 || reduce.matches || !last) {
        last = now;
        ctx.clearRect(0, 0, w, h);
        ctx.font = "14px monospace";
        particles.forEach(({ x, y, speed, phase }, i) => {
          if (mode === "Party") {
            ctx.save();
            ctx.translate(x + 22 * Math.sin(y / 52 + phase), y);
            ctx.rotate(y / 30 + phase);
            ctx.fillStyle = ["#f989c9", "#ffd468", "#65fbd3", "#87afff"][i % 4];
            ctx.fillRect(-4, -2, 9, 5);
            ctx.restore();
          } else {
            for (let j = 0; j < 12; j++) {
              ctx.fillStyle = j === 0 ? "#beffec" : "rgba(70,255,175," + (12 - j) / 14 + ")";
              ctx.fillText("01YC{}<>λ"[(Math.floor(y / 24) + phase + j) % 9], x, y - j * 16);
            }
          }
          particles[i].y = y > h + 200 ? 0 : y + speed * dt;
        });
      }
      if (!reduce.matches) frame = requestAnimationFrame(draw);
    }
    function restart() {
      cancelAnimationFrame(frame);
      resize();
      last = 0;
      draw(0);
    }
    restart();
    window.addEventListener("resize", restart);
    reduce.addEventListener("change", restart);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", restart);
      reduce.removeEventListener("change", restart);
    };
  }, [mode]);
  return <canvas ref={canvas} className="lab-overlay" aria-hidden="true" />;
}

function Gravity() {
  const box = useRef(null);
  useEffect(() => {
    const stage = box.current;
    const items = Array.from(stage.children).map((node, i) => ({
      node,
      x: 8 + (i % 2) * stage.clientWidth * 0.46,
      y: 5 + Math.floor(i / 2) * 64,
      vx: i % 2 ? -30 : 30,
      vy: 0,
    }));
    let frame,
      last = performance.now(),
      drag = null;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    function bounds(p) {
      const w = stage.clientWidth - p.node.offsetWidth,
        h = stage.clientHeight - p.node.offsetHeight;
      if (p.x < 0 || p.x > w) p.vx *= -0.72;
      if (p.y > h || p.y < 0) p.vy *= -0.55;
      p.x = Math.max(0, Math.min(w, p.x));
      p.y = Math.max(0, Math.min(h, p.y));
    }
    function tick(t) {
      const dt = Math.min(0.032, (t - last) / 1000);
      last = t;
      for (const p of items) {
        if (p !== drag && !reduce.matches) {
          p.vy += 800 * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.vx *= 0.995;
        }
        bounds(p);
      }
      for (let i = 0; i < items.length; i++)
        for (const b of items.slice(i + 1)) {
          const a = items[i],
            dx = b.x - a.x,
            dy = b.y - a.y;
          if (Math.abs(dx) >= a.node.offsetWidth || Math.abs(dy) >= a.node.offsetHeight) continue;
          const top = dy > 0 ? a : b,
            bottom = dy > 0 ? b : a;
          if (top !== drag) {
            top.y = bottom.y - top.node.offsetHeight;
            top.vy = Math.min(0, top.vy * -0.28);
          } else if (bottom !== drag) bottom.y = top.y + top.node.offsetHeight;
        }
      for (const p of items) {
        bounds(p);
        p.node.style.transform = "translate(" + p.x + "px," + p.y + "px)";
      }
      if (!reduce.matches) frame = requestAnimationFrame(tick);
    }
    function redraw() {
      if (reduce.matches) tick(performance.now());
    }
    function down(e) {
      drag = items.find((p) => p.node === e.target);
      if (!drag) return;
      drag.node.setPointerCapture(e.pointerId);
      drag.dx = e.clientX - drag.x;
      drag.dy = e.clientY - drag.y;
    }
    function move(e) {
      if (!drag) return;
      drag.x = e.clientX - drag.dx;
      drag.y = e.clientY - drag.dy;
      redraw();
    }
    function up() {
      if (drag) {
        drag.vy = 0;
        drag = null;
      }
    }
    function launch(e) {
      const p = items.find((x) => x.node === e.target);
      if (p) {
        p.vy = -510;
        p.vx = Math.random() * 220 - 110;
        if (reduce.matches) {
          p.x = Math.random() * stage.clientWidth;
          p.y = Math.random() * stage.clientHeight;
          redraw();
        }
      }
    }
    function restart() {
      cancelAnimationFrame(frame);
      tick(performance.now());
    }
    const events = {
      pointerdown: down,
      pointermove: move,
      pointerup: up,
      pointercancel: up,
      click: launch,
    };
    for (const [k, v] of Object.entries(events)) stage.addEventListener(k, v);
    reduce.addEventListener("change", restart);
    restart();
    return () => {
      cancelAnimationFrame(frame);
      reduce.removeEventListener("change", restart);
      for (const [k, v] of Object.entries(events)) stage.removeEventListener(k, v);
    };
  }, []);
  return (
    <>
      <p>Drag a piece or tap to launch it.</p>
      <div className="gravity-box" ref={box}>
        {["YC", "React", "Python", "AWS", "Claude", "SQL"].map((s) => (
          <button key={s}>{s}</button>
        ))}
      </div>
    </>
  );
}

const routes = {
  home: "/",
  projects: "/projects",
  experience: "/experience",
  about: "/about",
  resume: "/resume",
  contact: "/contact",
};
function Terminal({ exit }) {
  const [value, set] = useState(""),
    [lines, log] = useState([]);
  const navigate = useNavigate();
  function run(command) {
    const cmd = command.trim().toLowerCase();
    set("");
    if (cmd === "exit") return exit();
    if (cmd === "clear") return log([]);
    if (Object.prototype.hasOwnProperty.call(routes, cmd)) {
      exit();
      return navigate(routes[cmd]);
    }
    const text =
      cmd === "whoami"
        ? "Yahav Corcos · AI Engineer & Software Developer"
        : cmd === "ls"
          ? featured.map((x) => x.name).join(" / ")
          : cmd === "help"
            ? "Try a command below, or type clear or exit."
            : "Unknown command. Type help.";
    log((old) => [...old.slice(-3), [cmd, text]]);
  }
  return (
    <div className="shell">
      <p>yc@portfolio ~ % help</p>
      <div aria-live="polite">
        {lines.map(([cmd, text], i) => (
          <p key={i}>
            $ {cmd}
            <br />
            {text}
          </p>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          run(value);
        }}
      >
        ${" "}
        <input
          aria-label="Terminal command"
          maxLength={60}
          value={value}
          onChange={(e) => set(e.target.value)}
        />
        <button>Run</button>
      </form>
      {["whoami", "ls", ...Object.keys(routes), "exit"].map((cmd) => (
        <button key={cmd} onClick={() => run(cmd)}>
          {cmd}
        </button>
      ))}
    </div>
  );
}
function deck() {
  const cards = ["JS", "AI", "YC", "SQL", "JS", "AI", "YC", "SQL"];
  for (let i = cards.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}
function Pairs() {
  const [cards, shuffle] = useState(deck),
    [shown, show] = useState([]),
    [matched, match] = useState([]),
    [turns, count] = useState(0);
  useEffect(() => {
    if (shown.length !== 2) return;
    const timer = setTimeout(() => show([]), 800);
    return () => clearTimeout(timer);
  }, [shown]);
  function pick(i) {
    if (shown.length === 2 || shown.includes(i) || matched.includes(i)) return;
    if (shown.length) {
      count(turns + 1);
      if (cards[shown[0]] === cards[i]) {
        match([...matched, ...shown, i]);
        show([]);
        return;
      }
    }
    show([...shown, i]);
  }
  return (
    <>
      <p role="status">
        {matched.length === 8 ? "All four pairs found!" : "Find four matching pairs."} Turns ·{" "}
        {turns}
      </p>
      <div className="pairs">
        {cards.map((c, i) => (
          <button
            key={i}
            aria-label={
              "Tile " + (i + 1) + " " + (matched.includes(i) || shown.includes(i) ? c : "hidden")
            }
            disabled={matched.includes(i)}
            onClick={() => pick(i)}
          >
            {matched.includes(i) || shown.includes(i) ? c : "?"}
          </button>
        ))}
      </div>
      <button
        className="action"
        onClick={() => {
          shuffle(deck());
          show([]);
          match([]);
          count(0);
        }}
      >
        Shuffle
      </button>
    </>
  );
}

export default function Lab({ exit }) {
  const [mode, choose] = useState("");
  const [found, save] = useState(() => {
    try {
      const data = JSON.parse(localStorage.getItem("yc-discoveries"));
      return modes.filter((m) => Array.isArray(data) && data.includes(m));
    } catch {
      return [];
    }
  });
  function select(m) {
    choose(m);
    if (found.includes(m)) return;
    const next = [...found, m];
    save(next);
    try {
      localStorage.setItem("yc-discoveries", JSON.stringify(next));
    } catch {
      /* Session only */
    }
  }
  const effect = ["Digital rain", "Party"].includes(mode);
  return (
    <>
      {effect && <Effects mode={mode} />}
      <div
        className={
          "secret-panel " +
          (mode === "Terminal" ? "terminal" : "") +
          (effect ? " effect-panel" : "")
        }
      >
        <div className="lab-row">
          <button onClick={() => (mode ? choose("") : exit())}>
            {mode ? "← Arcade" : "← Portfolio"}
          </button>
          <button aria-label="Close arcade" onClick={exit}>
            ×
          </button>
        </div>
        {!mode ? (
          <>
            <div className="eyebrow">Hidden level · {found.length} / 6</div>
            <h2>After hours</h2>
            <p>
              {found.length === 6
                ? "Achievement unlocked · Full stack explorer"
                : "Try all six to unlock a secret title."}
            </p>
            <div className="lab-list">
              {modes.map((m, i) => (
                <button key={m} onClick={() => select(m)}>
                  <span aria-hidden="true">{icons[i]}</span>
                  {m}
                  {found.includes(m) && " ✓"}
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            {mode !== "Spot the Bug" && <h2>{mode}</h2>}
            {mode === "Spot the Bug" && (
              <div className="bug-game">
                <Game />
              </div>
            )}
            {mode === "Gravity" && <Gravity />}
            {mode === "Terminal" && <Terminal exit={exit} />}
            {mode === "Pair the Stack" && <Pairs />}
          </>
        )}
      </div>
    </>
  );
}
