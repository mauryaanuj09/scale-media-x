import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { HoverButton } from "../components/HoverButton";
import { Logo } from "../components/Logo";
import ScrollVelocity from "../components/reactbits/ScrollVelocity";
import { heroPhotos, strip } from "../data";
import { Intro, playsIntro } from "./Intro";

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const calm = useReducedMotion();
  const [intro, setIntro] = useState(playsIntro);
  const [open, setOpen] = useState(!intro); // the headline waits for the intro to open the page
  const photo = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const area = useRef<HTMLDivElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 90, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 90, damping: 18 });

  useEffect(() => {
    if (calm) return;
    const t = setInterval(() => { if (!document.hidden) setIndex((i) => (i + 1) % heroPhotos.length); }, 2400);
    return () => clearInterval(t);
  }, [calm]);

  // The photo drifts a little towards the cursor, but never under the headline.
  const follow = (ev: PointerEvent) => {
    if (ev.pointerType !== "mouse" || calm || !area.current) return;
    const r = area.current.getBoundingClientRect();
    x.set((ev.clientX - r.left - r.width / 2) * 0.03);
    y.set((ev.clientY - r.top - r.height / 2) * 0.05);
  };

  const line = (delay: number) => ({
    initial: calm ? false : { y: "105%" },
    animate: { y: open ? 0 : "105%" },
    transition: { duration: 1, delay, ease },
  } as const);

  return (
    <header id="top" onPointerMove={follow} onPointerLeave={() => { x.set(0); y.set(0); }} className="relative flex min-h-svh flex-col overflow-clip">
      {intro && <Intro target={photo} onOpen={() => setOpen(true)} onDone={() => setIntro(false)} />}

      <div className="wrap relative z-30 flex items-center justify-between gap-4 py-5">
        <Logo />
        <nav aria-label="Main" className="hidden gap-7 rounded-md bg-paper px-6 py-3 font-bold md:flex">
          {[["What we do", "#what"], ["Services", "#services"], ["Industries", "#industries"], ["Free demo", "#demo"]].map(([label, href]) => (
            <a key={href} href={href} className="text-ink no-underline decoration-orange decoration-3 underline-offset-6 hover:underline">{label}</a>
          ))}
        </nav>
        <a href="#contact" className="flex items-center gap-2 rounded-md bg-paper px-5 py-3 font-bold text-ink no-underline transition-colors hover:bg-orange">Contact</a>
      </div>

      <div ref={area} className="wrap flex flex-1 flex-col justify-center py-6">
        <div className="contents md:relative md:block">
        <motion.div ref={photo} style={{ x, y }} className="relative order-2 mt-8 aspect-[4/3] w-full overflow-hidden rounded-sm md:absolute md:right-0 md:top-0 md:mt-0 md:bottom-[.8vw] md:aspect-auto md:w-[21vw]">
          <AnimatePresence initial={false}>
            <motion.img key={index} src={heroPhotos[index]} alt="" className="absolute inset-0 size-full object-cover"
              initial={{ clipPath: "inset(0 100% 0 0)" }} animate={{ clipPath: "inset(0 0% 0 0)" }} exit={{ opacity: 0.99 }} transition={{ duration: 0.7, ease }} />
          </AnimatePresence>
        </motion.div>

        <h1 className="display pointer-events-none relative z-10 text-[10.8vw] uppercase md:text-[min(9vw,15.5svh)]">
          <span className="mb-[.25em] block overflow-clip pb-[.04em] text-[.53em]"><motion.span className="block" {...line(0.15)}>We don&rsquo;t just build websites.</motion.span></span>
          <span className="block overflow-clip pb-[.04em]"><motion.span className="block" {...line(0.25)}>We build systems</motion.span></span>
          <span className="block overflow-clip pb-[.04em]"><motion.span className="block" {...line(0.35)}><em>that grow</em></motion.span></span>
          <span className="block overflow-clip pb-[.12em]"><motion.span className="block" {...line(0.45)}><em>businesses.</em></motion.span></span>
        </h1>
        </div>
        <motion.div initial={calm ? false : { opacity: 0 }} animate={{ opacity: open ? 1 : 0 }} transition={{ delay: open ? 0.7 : 0, duration: 0.6 }} className="relative z-10 mt-5 flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:gap-10">
          <p className="max-w-[31em] text-lg leading-snug">ScaleX is a digital marketing agency for businesses in India and the US. We build your website, bring buyers to it and help you turn them into customers.</p>
          <div className="flex flex-wrap gap-3">
            <HoverButton href="#demo">See your free demo</HoverButton>
          </div>
        </motion.div>
      </div>

      <div className="relative z-20 mt-6 bg-orange py-4 text-ink">
        <ScrollVelocity
          velocity={55}
          numCopies={4}
          scrollerClassName="display !tracking-tight !drop-shadow-none"
          fontSize="clamp(1.7rem, 3.2vw, 3.2rem)"
          texts={[strip.map((s, i) => (
            <span key={s} className="mr-[.5em]">
              {i % 2 ? <em>{s}</em> : s}
              <svg viewBox="0 0 64 28" aria-hidden className="ml-[.5em] inline-block h-[.42em] fill-ink"><path d="M0 0h15l17 9 17-9h15L41 14l23 14H49l-17-9-17 9H0l23-14z" /></svg>
            </span>
          ))]}
        />
      </div>
    </header>
  );
}
