import { motion } from "motion/react";
import { useCallback, useEffect, useRef, useState, type RefObject } from "react";

/* The opening film: loose blocks build a website, the website turns into a connected
   system that climbs, the system folds into our X, and the growing line of the X opens the page.
   To change the speed, edit `times` (seconds). */
const times = { system: 1.15, mark: 2.2, fill: 3.0, open: 3.45, wipe: 4.2, done: 4.7 };

const snap = [0.16, 1, 0.3, 1] as const;
const swing = [0.7, 0, 0.2, 1] as const;

type Box = [x: number, y: number, w: number, h: number];
type Point = [x: number, y: number];
type Stage = { w: number; h: number; site: Box[]; nodes: Point[]; pill: [number, number]; line: string };

/* The first five blocks become the five services. The last three become signals running along the line. */
const looks = [
  { color: "var(--color-yellow)", label: "Website" },
  { color: "var(--color-sky)", label: "SEO" },
  { color: "var(--color-paper)", label: "Ads" },
  { color: "var(--color-coral)", label: "Media" },
  { color: "var(--color-yellow)", label: "Growth" },
  { color: "var(--color-paper)" },
  { color: "var(--color-sky)" },
  { color: "var(--color-yellow)" },
];

const wide: Stage = {
  w: 1000, h: 620, pill: [176, 70],
  site: [[150, 130, 400, 96], [570, 130, 280, 200], [150, 350, 220, 150], [390, 350, 220, 150], [630, 350, 220, 150], [150, 66, 700, 44], [150, 242, 290, 34], [150, 292, 150, 38]],
  nodes: [[130, 520], [315, 440], [500, 345], [685, 225], [870, 90]],
  line: "M130 520 C195 498 255 470 315 440 S440 380 500 345 S628 270 685 225 S815 135 870 90",
};
const tall: Stage = {
  w: 600, h: 900, pill: [230, 88],
  site: [[50, 150, 500, 110], [50, 390, 500, 190], [50, 600, 154, 160], [223, 600, 154, 160], [396, 600, 154, 160], [50, 80, 500, 50], [50, 280, 330, 34], [50, 332, 190, 40]],
  nodes: [[140, 780], [225, 625], [300, 465], [375, 300], [450, 130]],
  line: "M140 780 C170 728 200 680 225 625 S277 520 300 465 S350 355 375 300 S428 185 450 130",
};

/* Where each block flies in from, as shares of the stage. */
const from: [number, number, number][] = [[-1.1, -0.3, -18], [1.2, -0.5, 22], [-0.9, 1, 24], [0.1, 1.3, -14], [1.1, 1, 18], [0, -1, 6], [-1.2, 0.3, -30], [1.2, 0.4, 34]];

/* The growing line of the X as 4 points, so it can fill the screen and then become the button. */
const polygon = (pts: Point[]) => `polygon(${pts.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(", ")})`;
const onScreen = (pts: Point[], size: number) => polygon(pts.map(([x, y]) => [innerWidth / 2 + (x - 50) * size, innerHeight / 2 + (y - 50) * size]));
const start = (size: number) => onScreen([[3, 100], [20, 100], [20, 100], [3, 100]], size);
const line = (size: number) => onScreen([[3, 100], [20, 100], [100, 0], [55, 0]], size);
const frame = (l: number, t: number, w: number, h: number) => polygon([[l, t + h], [l + w, t + h], [l + w, t], [l, t]]);

/** Plays when the site is opened or reloaded, not when someone comes back from a demo or follows a section link. */
export const playsIntro = () => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || location.hash) return false;
  const type = (performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined)?.type;
  if (type === "reload") return true;
  return type !== "back_forward" && !document.referrer.startsWith(location.origin);
};

type Phase = "site" | "system" | "mark" | "fill" | "open" | "wipe";

export function Intro({ target, onOpen, onDone }: { target: RefObject<HTMLElement | null>; onOpen: () => void; onDone: () => void }) {
  const [phase, setPhase] = useState<Phase>("site");
  const [slot, setSlot] = useState("");
  const [stage] = useState(() => (innerWidth < innerHeight ? tall : wide));
  const [scale] = useState(() => Math.min((innerWidth * 0.92) / stage.w, (innerHeight * 0.9) / stage.h));
  const timers = useRef<number[]>([]);
  const ending = useRef(false);
  const calls = useRef({ onOpen, onDone });
  calls.current = { onOpen, onDone };

  const run = useCallback((start: number, skipped: boolean) => {
    timers.current.forEach(clearTimeout);
    const at = (t: number, fn: () => void) => window.setTimeout(fn, Math.max(0, t - start) * 1000);
    timers.current = [
      ...(skipped ? [] : [at(times.system, () => setPhase("system")), at(times.mark, () => setPhase("mark"))]),
      at(times.fill, () => { ending.current = true; setPhase("fill"); }),
      at(times.open, () => {
        const r = target.current?.getBoundingClientRect();
        setSlot(r ? frame(r.left, r.top, r.width, r.height) : frame(0, 0, innerWidth, 0));
        setPhase("open");
        calls.current.onOpen();
      }),
      at(times.wipe, () => setPhase("wipe")),
      at(times.done, () => calls.current.onDone()),
    ];
  }, [target]);

  const skip = useCallback(() => { if (!ending.current) { ending.current = true; run(times.fill, true); } }, [run]);

  useEffect(() => {
    ending.current = false;
    run(0, false);
    const events = ["wheel", "touchmove", "keydown", "pointerdown"] as const;
    events.forEach((n) => addEventListener(n, skip, { passive: true }));
    return () => { timers.current.forEach(clearTimeout); events.forEach((n) => removeEventListener(n, skip)); };
  }, [run, skip]);

  const open = phase === "open" || phase === "wipe";
  const [pw, ph] = stage.pill;

  const place = (i: number) => {
    const [x, y, w, h] = stage.site[i];
    if (phase === "site") return { left: x, top: y, width: w, height: h, borderRadius: 10, x: 0, y: 0, rotate: 0, scale: 1 };
    if (phase === "system") {
      if (i < 5) return { left: stage.nodes[i][0] - pw / 2, top: stage.nodes[i][1] - ph / 2, width: pw, height: ph, borderRadius: ph / 2, x: 0, y: 0, rotate: 0, scale: 1 };
      // Signals: jump to the start of the line, then run along it, behind every service.
      return { left: [x, ...stage.nodes.map((n) => n[0] - 11)], top: [y, ...stage.nodes.map((n) => n[1] - 11)], width: 22, height: 22, borderRadius: 11, x: 0, y: 0, rotate: 0, scale: 1 };
    }
    return { left: stage.w / 2 - 20, top: stage.h / 2 - 20, width: 40, height: 40, borderRadius: 20, x: 0, y: 0, rotate: 0, scale: 0 };
  };
  const pace = (i: number) => {
    if (phase === "site") return { duration: 0.8, delay: i * 0.035, ease: snap };
    if (phase === "system") return i < 5
      ? { duration: 0.6, delay: i * 0.05, ease: swing }
      : { duration: 1.15, delay: (i - 5) * 0.09, ease: "easeInOut" as const, width: { duration: 0.35 }, height: { duration: 0.35 }, borderRadius: { duration: 0.35 } };
    return { duration: 0.42, delay: i * 0.015, ease: swing };
  };

  const small = Math.min(innerWidth * 0.5, 280) / 100;
  const full = frame(0, 0, innerWidth, innerHeight);

  return (
    <div className={`fixed inset-0 z-50 overflow-hidden ${open ? "pointer-events-none" : ""}`}>
      {!open && (
        <div className="absolute inset-0 bg-cobalt">
          <div aria-hidden className="absolute top-1/2 left-1/2" style={{ width: stage.w, height: stage.h, transform: `translate(-50%, -50%) scale(${scale})` }}>
            <svg viewBox={`0 0 ${stage.w} ${stage.h}`} className="absolute inset-0 size-full overflow-visible">
              <motion.path d={stage.line} fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={phase === "system" ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
                transition={phase === "system" ? { pathLength: { duration: 0.75, delay: 0.3, ease: "easeInOut" }, opacity: { duration: 0.01, delay: 0.3 } } : { duration: 0.2 }} />
            </svg>
            {looks.map((look, i) => (
              <motion.div key={i} className="absolute grid place-items-center overflow-hidden will-change-transform" style={{ background: look.color, zIndex: look.label ? 1 : 0 }}
                initial={{ left: stage.site[i][0], top: stage.site[i][1], width: stage.site[i][2], height: stage.site[i][3], borderRadius: 10, x: from[i][0] * stage.w, y: from[i][1] * stage.h, rotate: from[i][2], scale: 0.7 }}
                animate={place(i)} transition={pace(i)}>
                {look.label && (
                  <motion.span className="display text-ink" style={{ fontSize: ph * 0.5 }} initial={{ opacity: 0 }}
                    animate={{ opacity: phase === "system" ? 1 : 0 }} transition={{ duration: 0.2, delay: phase === "system" ? 0.35 + i * 0.05 : 0 }}>{look.label}</motion.span>
                )}
              </motion.div>
            ))}
          </div>
          <motion.svg aria-hidden viewBox="0 0 100 100" className="absolute top-1/2 left-1/2" style={{ width: small * 100, height: small * 100, x: "-50%", y: "-50%" }}
            initial={{ opacity: 0 }} animate={{ opacity: phase === "mark" || phase === "fill" ? 1 : 0 }} transition={{ duration: 0.15, delay: phase === "mark" ? 0.2 : 0 }}>
            <path fill="#fff" d="M36 0H0l27.24 42.56L43.37 11.52zM64 100h36L67.29 48.89l-20 25z" />
          </motion.svg>
          <button type="button" onClick={skip} className="absolute right-4 bottom-4 px-4 py-3 font-bold text-white focus-visible:outline-white">Skip</button>
        </div>
      )}
      <motion.div aria-hidden className="absolute inset-0 bg-yellow"
        initial={{ clipPath: start(small), opacity: 0 }}
        animate={{ clipPath: phase === "mark" ? line(small) : phase === "fill" ? full : open ? slot : start(small), opacity: phase === "mark" || phase === "fill" || phase === "open" ? 1 : 0 }}
        transition={phase === "mark" ? { duration: 0.5, delay: 0.12, ease: snap, opacity: { duration: 0.01, delay: 0.12 } } : phase === "fill" ? { duration: 0.43, ease: [0.7, 0, 0.84, 0], opacity: { duration: 0.01 } } : { duration: 0.75, ease: [0.45, 0.1, 0.1, 1], opacity: { duration: 0.4 } }} />
    </div>
  );
}
