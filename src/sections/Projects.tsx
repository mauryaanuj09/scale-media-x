import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { HoverButton } from "../components/HoverButton";
import { Logo } from "../components/Logo";
import { whatsapp } from "../data";
import { count, delivered, pictures, work, type Project } from "../work";

/* The page work.html. The projects are in src/work.ts. */

const tones = ["bg-sky", "on-dark bg-cobalt", "bg-paper", "on-dark bg-ink"];

/* Without a layout of their own, pieces open like a hand of cards. */
const hand = (n: number) => {
  const width = n > 3 ? 36 : 42, step = n > 1 ? (100 - width) / (n - 1) : 0;
  return {
    height: width * 1.25 + 14,
    spots: Array.from({ length: n }, (_, i) => {
      const off = n > 1 ? (i / (n - 1)) * 2 - 1 : 0; // -1 left, 1 right
      return [n > 1 ? i * step : (100 - width) / 2, 3 + Math.abs(off) * 7, width, off * 7] as const;
    }),
  };
};

export function WorkHeader() {
  return (
    <header id="top" className="on-dark overflow-clip bg-cobalt">
      <div className="wrap work-bar flex items-center justify-between gap-4 py-5">
        <Logo href="./" label="Scale Media X, home" />
        <nav aria-label="Main" className="hidden gap-5 rounded-xl border-3 border-ink bg-paper px-5 py-2.5 font-bold whitespace-nowrap min-[940px]:flex lg:gap-7 lg:px-6">
          {[["What we do", "./#what"], ["Services", "./#services"], ["Our work", "./work.html"], ["Industries", "./#industries"], ["Free demo", "./#demo"]].map(([label, href]) => (
            <a key={href} href={href} aria-current={label === "Our work" ? "page" : undefined} className="text-ink no-underline decoration-cobalt decoration-3 underline-offset-6 hover:underline aria-[current]:underline">{label}</a>
          ))}
        </nav>
        <a href="#contact" className="brand-btn">Contact</a>
      </div>
      <div className="wrap grid items-center gap-x-12 gap-y-8 pt-8 pb-14 lg:min-h-[calc(100svh-6rem)] lg:grid-cols-[1.2fr_1fr] lg:pt-4">
        <div>
          <h1 className="display text-[clamp(2.7rem,5.5vw,6.2rem)]">{delivered} projects delivered. <em className="block">Here {work.length === 1 ? "is" : "are"} {count}.</em></h1>
          <p className="mt-6 max-w-[31em] text-lg">Websites, ads, online stores and social media. Every poster, page and screen below is real work from the job.</p>
          <nav aria-label="Projects" className="mt-8 flex flex-wrap gap-2.5">
            {work.map((p) => <a key={p.id} href={`#${p.id}`} className="rounded-lg border-2 border-white/45 px-3.5 py-2 leading-snug font-bold text-inherit no-underline transition-colors hover:border-yellow hover:bg-yellow hover:text-ink">{p.name}</a>)}
          </nav>
        </div>
        <img src="/assets/work/parcels.webp" alt="" width="1100" height="944" className="mx-auto h-auto w-full max-w-[25rem] lg:max-w-none" />
      </div>
    </header>
  );
}

function Chapter({ project: p, tone, flip, show }: { project: Project; tone: string; flip: boolean; show: (at: number) => void }) {
  const calm = useReducedMotion();
  const anchor = useRef<HTMLDivElement>(null);
  const { height, spots } = p.layout ?? hand(p.pieces.length);
  const pics = pictures(p);

  // On computers the next project slides over this one. Someone moving with the Tab key must not land on a covered project.
  const uncover = (target: Element) => {
    const top = anchor.current!.getBoundingClientRect().top;
    if (target.matches(":focus-visible") && Math.abs(top) > innerHeight / 2) scrollTo({ top: scrollY + top, behavior: "instant" });
  };

  return (
    <>
      <div ref={anchor} id={p.id} />
      <article aria-labelledby={`${p.id}-name`} onFocus={(e) => uncover(e.target)} className={`${tone} project-stick border-t-3 border-ink`}>
        <div className={`wrap grid items-center gap-x-[clamp(2.5rem,5vw,6rem)] gap-y-12 py-[clamp(3.5rem,7vh,6rem)] lg:min-h-[inherit] ${flip ? "lg:grid-cols-[1.6fr_1fr]" : "lg:grid-cols-[1fr_1.6fr]"}`}>
          <div className={flip ? "lg:order-last" : ""}>
            <p className="flex flex-wrap gap-2.5 text-ink">
              {p.tags.map((t, i) => <span key={t} className={`rounded-md px-3 py-1 text-base leading-snug font-bold ${i ? "rotate-1 bg-coral" : "-rotate-2 bg-yellow"}`}>{t}</span>)}
            </p>
            <h2 id={`${p.id}-name`} className="display mt-5 text-[clamp(2.3rem,4.2vw,4.6rem)]"><em>{p.name}</em></h2>
            <ul className="mt-6 grid gap-2.5 text-lg leading-snug">
              {p.done.map((d) => (
                <li key={d} className="flex gap-3">
                  <svg viewBox="0 0 26 26" aria-hidden className="mt-[.15em] size-[1.05em] shrink-0 fill-none stroke-(--accent) stroke-[5]"><path d="M3 14l7 7L23 5" /></svg>
                  {d}
                </li>
              ))}
            </ul>
            <button type="button" className="brand-btn mt-8" onClick={() => show(0)}>See it up close<span className="sr-only">: {p.name}</span></button>
          </div>

          <ul className="relative mx-auto w-full" style={{ aspectRatio: `100 / ${height}`, maxWidth: `${(82 * 100) / height}svh` }}>
            {p.pieces.map((caption, i) => {
              const [x, y, w, tilt] = spots[i] ?? [30, 10, 40, 0];
              return (
                <motion.li
                  key={caption}
                  className="absolute focus-within:z-10 hover:z-10"
                  style={{ left: `${x}%`, top: `${(y / height) * 100}%`, width: `${w}%` }}
                  initial={calm ? false : { x: `${((50 - x - w / 2) / w) * 100}%`, y: 60, rotate: 0, opacity: 0 }}
                  animate={calm ? { rotate: tilt } : undefined}
                  whileInView={calm ? undefined : { x: "0%", y: 0, rotate: tilt, opacity: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ type: "spring", stiffness: 90, damping: 16, delay: i * 0.07, opacity: { duration: 0.25, delay: i * 0.07 } }}
                >
                  <button type="button" aria-label={`${p.name}, ${caption}: see it larger`} onClick={() => show(i)} className="project-piece">
                    <img src={pics[i].src} alt="" className="block h-auto w-full" />
                  </button>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </article>
    </>
  );
}

const square = "grid size-12 shrink-0 place-items-center rounded-xl border-3 border-ink bg-paper text-ink transition-colors hover:bg-yellow";
const Icon = ({ d }: { d: string }) => <svg viewBox="0 0 20 20" aria-hidden className="size-5 fill-none stroke-current stroke-[2.6]"><path d={d} /></svg>;

/* One project's pictures, large, over the page. */
function Viewer({ project: p, start, onClose }: { project: Project; start: number; onClose: () => void }) {
  const box = useRef<HTMLDialogElement>(null);
  const [at, setAt] = useState(start);
  const pics = pictures(p);
  const move = (by: number) => setAt((v) => (v + by + pics.length) % pics.length);

  useEffect(() => {
    if (!box.current!.open) box.current!.showModal();
    document.documentElement.classList.add("overflow-hidden"); // the page behind does not move
    return () => document.documentElement.classList.remove("overflow-hidden");
  }, []);

  return (
    <dialog
      ref={box}
      aria-label={`${p.name}: pictures`}
      onClose={onClose}
      onKeyDown={(e) => { if (e.key === "ArrowRight") move(1); if (e.key === "ArrowLeft") move(-1); }}
      className="m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-mist text-ink"
    >
      <div className="grid h-full grid-rows-[auto_minmax(0,1fr)_auto]">
        <div className="flex items-center justify-between gap-4 border-b-3 border-ink bg-paper px-4 py-3 md:px-7">
          <div className="min-w-0">
            <p className="display text-[clamp(1.2rem,2.2vw,1.9rem)]">{p.name}</p>
            <p aria-live="polite" className="mt-1 leading-snug font-semibold text-cobalt">{pics[at].caption} <span className="text-ink">({at + 1} of {pics.length})</span></p>
          </div>
          <button type="button" aria-label="Close" onClick={() => box.current!.close()} className={square}><Icon d="M4 4l12 12M16 4L4 16" /></button>
        </div>
        <div className="flex min-h-0 items-center justify-center p-4 md:p-7" onClick={(e) => e.target === e.currentTarget && box.current!.close()}>
          <img key={at} src={pics[at].src} alt={`${p.name}: ${pics[at].caption}`} className="viewer-picture" />
        </div>
        <div className="work-bar flex items-center justify-between gap-3 border-t-3 border-ink bg-paper px-4 pt-3 pb-4 md:px-7">
          <div className="flex gap-2.5">
            <button type="button" aria-label="Previous picture" onClick={() => move(-1)} className={square}><Icon d="M17 10H4M9 5l-5 5 5 5" /></button>
            <button type="button" aria-label="Next picture" onClick={() => move(1)} className={square}><Icon d="M3 10h13M11 5l5 5-5 5" /></button>
          </div>
          <HoverButton href={whatsapp(`Hi Scale Media X, I saw your work for ${p.name}. I want something like this.`)} external>I want this too</HoverButton>
        </div>
      </div>
    </dialog>
  );
}

export function Projects() {
  const [open, setOpen] = useState<{ project: Project; at: number } | null>(null);
  return (
    <>
      {work.map((p, i) => <Chapter key={p.id} project={p} tone={tones[i % tones.length]} flip={i % 2 === 1} show={(at) => setOpen({ project: p, at })} />)}
      {open && <Viewer project={open.project} start={open.at} onClose={() => setOpen(null)} />}
    </>
  );
}
