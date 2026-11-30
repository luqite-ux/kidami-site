import { useEffect } from "react";
import { useChristmasSeason } from "../season/christmas";

const FLAKES = [
  { left: "3%", delay: "0s", duration: "13s", size: "16px", char: "❄", tone: "gold" },
  { left: "8%", delay: "2s", duration: "17s", size: "11px", char: "❄", tone: "white" },
  { left: "14%", delay: "6s", duration: "15s", size: "18px", char: "❄", tone: "red" },
  { left: "20%", delay: "1s", duration: "19s", size: "10px", char: "✦", tone: "gold" },
  { left: "26%", delay: "8s", duration: "14s", size: "15px", char: "❄", tone: "white" },
  { left: "33%", delay: "3.5s", duration: "18s", size: "12px", char: "❄", tone: "gold" },
  { left: "39%", delay: "5s", duration: "16s", size: "20px", char: "❄", tone: "white" },
  { left: "46%", delay: "0.6s", duration: "21s", size: "11px", char: "✦", tone: "red" },
  { left: "52%", delay: "7s", duration: "14s", size: "16px", char: "❄", tone: "gold" },
  { left: "58%", delay: "2.4s", duration: "17s", size: "13px", char: "❄", tone: "white" },
  { left: "64%", delay: "9s", duration: "15s", size: "18px", char: "❄", tone: "red" },
  { left: "71%", delay: "1.2s", duration: "20s", size: "10px", char: "✦", tone: "gold" },
  { left: "77%", delay: "4s", duration: "16s", size: "15px", char: "❄", tone: "white" },
  { left: "83%", delay: "6.5s", duration: "13s", size: "12px", char: "❄", tone: "gold" },
  { left: "90%", delay: "3s", duration: "18s", size: "17px", char: "❄", tone: "red" },
  { left: "96%", delay: "8s", duration: "15s", size: "11px", char: "✦", tone: "gold" },
];

/** Seasonal frame for every page. Removes itself after the cutoff, with the original site unchanged. */
export function ChristmasAtmosphere() {
  const on = useChristmasSeason();

  useEffect(() => {
    const root = document.documentElement;
    if (on) root.dataset.season = "christmas";
    else delete root.dataset.season;
    return () => {
      delete root.dataset.season;
    };
  }, [on]);

  if (!on) return null;

  return (
    <div className="xmas-snow" aria-hidden="true">
      {FLAKES.map((f) => (
        <span
          key={f.left}
          className={`xmas-flake xmas-flake-${f.tone}`}
          style={{
            left: f.left,
            animationDelay: f.delay,
            animationDuration: f.duration,
            fontSize: f.size,
          }}
        >
          {f.char}
        </span>
      ))}
    </div>
  );
}
