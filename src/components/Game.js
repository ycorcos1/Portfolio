import React, { useEffect, useRef, useState } from "react";
import "./Game.css";

const puzzles = [
  ["{}", "[]"],
  ["++", "+="],
  ["&&", "&"],
  ["===", "=="],
  ["</>", "<\\>"],
  ["0x0", "0xO"],
  ["=>", ">="],
  ["||", "|!"],
  ["101", "110"],
  ["!==", "!="],
];
const bestKey = "yc-bug-hunt-v1";
const seconds = (ms) => (ms / 1000).toFixed(2) + "s";
const randomTile = () => Math.floor(Math.random() * 9);

export default function Game() {
  const [round, setRound] = useState(-1);
  const [target, setTarget] = useState(0);
  const [misses, setMisses] = useState([]);
  const [time, setTime] = useState(0);
  const [best, setBest] = useState(() => {
    try {
      return Number(localStorage.getItem(bestKey)) || 0;
    } catch {
      return 0;
    }
  });
  const start = useRef(0);
  const done = round === puzzles.length;
  const playing = round >= 0 && !done;
  const penalty = useRef(0);

  useEffect(() => {
    if (!playing) return;
    const tick = setInterval(
      () => setTime(performance.now() - start.current + penalty.current),
      50
    );
    return () => clearInterval(tick);
  }, [playing]);

  function begin() {
    start.current = performance.now();
    penalty.current = 0;
    setTime(0);
    setTarget(randomTile());
    setRound(0);
    setMisses([]);
  }

  function choose(i) {
    if (misses.includes(i)) return;
    if (i !== target) {
      penalty.current += 2000;
      setMisses([...misses, i]);
      return;
    }
    if (round === puzzles.length - 1) {
      const result = performance.now() - start.current + penalty.current;
      setTime(result);
      if (!best || result < best) {
        setBest(result);
        try {
          localStorage.setItem(bestKey, String(result));
        } catch {
          /* Session only */
        }
      }
    }
    setTarget((target + 1 + Math.floor(Math.random() * 8)) % 9);
    setMisses([]);
    setRound(round + 1);
  }

  return (
    <>
      <div className="bug-label">YC / SECRET ARCADE</div>
      <h2 id="bug-title">Spot the Bug</h2>
      {playing ? (
        <>
          <div className="bug-stats">
            <span role="status">
              Round {round + 1} / {puzzles.length}
            </span>
            <span>{seconds(time)}</span>
          </div>
          <div className="bug-grid">
            {Array.from({ length: 9 }, (_, i) => (
              <button
                key={i}
                type="button"
                aria-disabled={misses.includes(i)}
                onClick={() => choose(i)}
              >
                {misses.includes(i) ? "+2s" : puzzles[round][Number(i === target)]}
              </button>
            ))}
          </div>
          <p>Find the odd snippet. Each miss adds 2s.</p>
        </>
      ) : (
        <div className="bug-lobby">
          <svg
            aria-hidden="true"
            viewBox="0 0 15 15"
            width="80"
            fill="currentColor"
            shapeRendering="crispEdges"
          >
            <path d="M4 1h2v2H4zm5 0h2v2H9zM5 3h5v2H5zM3 5h9v6h-2v2H5v-2H3zM1 4h2v2H1zm11 0h2v2h-2zM0 8h3v1H0zm12 0h3v1h-3zM1 11h2v2H1zm11 0h2v2h-2z" />
            <path fill="#081121" d="M5 6h1v2H5zm4 0h1v2H9zM7 10h1v3H7z" />
          </svg>
          {done && (
            <strong role="status">
              {best === time ? "New best!" : "All clear!"} {seconds(time)}
            </strong>
          )}
          <p>
            {done
              ? "10 bugs squashed. Penalty +" + penalty.current / 1000 + "s."
              : "Find the odd snippet in each of 10 rounds. Every miss adds 2 seconds."}
          </p>
          <button type="button" onClick={begin}>
            {done ? "Play again" : "Start hunt"}
          </button>
          {best > 0 && <small>Personal best · {seconds(best)}</small>}
        </div>
      )}
    </>
  );
}
