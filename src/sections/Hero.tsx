import { useEffect, useRef, useState, type CSSProperties } from "react";
import { HoverButton } from "../components/HoverButton";
import { Logo, Mark } from "../components/Logo";
import ScrollVelocity from "../components/reactbits/ScrollVelocity";
import { storyCards } from "../data";
import { services } from "../services";
import { experience } from "../work";
import { Intro, playsIntro } from "./Intro";
import { startStory } from "./story/engine";
import { icons, palette } from "./story/icons";
import "./story/story.css";

/* Pictures for the story. Each comes from one sheet; `crop` says which part to show. */
const CDN = "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/";
const image = (file: string, w: number) => `https://images.higgs.ai/?default=1&output=webp&url=${encodeURIComponent(CDN + file)}&w=${w}&q=85`;
const sheet = image("hf_20261118_061547_979f8673-f904-4102-90a0-6458bce33bc8.png", 1200);
const sprites = {
  plane: { src: sheet, crop: [0.594, 0.613, 0.891, 0.816] },
  camera: { src: image("hf_20261118_061547_10365665-40d3-4390-944f-7bcb10dc6d4a.png", 1400), crop: [0.148, 0.141, 0.879, 0.809] },
};
const skyPlate = image("hf_20261118_061434_a222c9d2-715b-44b7-873f-0548d1624211.png", 1600);
const skyVideo = `${CDN}hf_20261118_065029_a6ae2ebb-cd79-41fd-ae60-6b66fdda04ee.mp4`;

const sprite = (name: keyof typeof sprites): CSSProperties => {
  const { src, crop: [x0, y0, x1, y1] } = sprites[name], dx = x1 - x0, dy = y1 - y0;
  return { backgroundImage: `url("${src}")`, backgroundSize: `${100 / dx}% ${100 / dy}%`, backgroundPosition: `${(x0 / (1 - dx)) * 100}% ${(y0 / (1 - dy)) * 100}%`, aspectRatio: `${dx / dy}` };
};
const css = (vars: Record<string, string | number>) => vars as CSSProperties;

const LAST = ["that grow ", "businesses."]; // on phones the first part is its own line
const LINES = "Growing brands that move people. Building fast and findable websites and campaigns. Every click is a chance to start a conversation and a sale. We bring design, search, ads and stories together to turn attention into customers.";

/* Stickers: Label sits around a line, Tag is a word inside it. */
const Label = ({ children, color, r, i, className }: { children: string; color: string; r: number; i: number; className: string }) => (
  <span className={`st-label ${className}`} style={{ background: `var(--color-${color})`, ...css({ "--r": `${r}deg`, "--i": i }) }}>{children}</span>
);
const Tag = ({ children, color, r, i }: { children: string; color: string; r: number; i: number }) => (
  <><span className="st-tag" style={{ background: `var(--color-${color})`, ...css({ "--r": `${r}deg`, "--i": i }) }}>{children}</span> </>
);

/* Words that fade up one after another. *word* = grey. */
const Rise = ({ text, from = 0, gap = 1 }: { text: string; from?: number; gap?: number }) => (
  <>{text.split(" ").map((w, i) => <span key={i}><span className="st-w st-pop" style={css({ "--i": from + i * gap })}>{w.startsWith("*") ? <b>{w.slice(1)}</b> : w}</span> </span>)}</>
);

export function Hero() {
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLDivElement>(null);
  const story = useRef<ReturnType<typeof startStory>>(null);
  const [intro, setIntro] = useState(playsIntro);
  const [open, setOpen] = useState(!intro); // the page waits for the intro film

  useEffect(() => {
    const s = (story.current = startStory(root.current!, open));
    return () => s.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={root} className={`st ${open ? "is-open" : ""}`}>
      {intro && <Intro target={button} onOpen={() => { setOpen(true); story.current?.open(); }} onDone={() => setIntro(false)} />}

      <div data-s="nav" className="st-nav">
        <div className="wrap flex items-center justify-between gap-4 py-5">
          <Logo />
          <nav aria-label="Main" className="hidden gap-5 rounded-xl border-3 border-ink bg-paper px-5 py-2.5 font-bold whitespace-nowrap min-[940px]:flex lg:gap-7 lg:px-6">
            {[["What we do", "#what"], ["Services", "#services"], ["Our work", "./work.html"], ["Industries", "#industries"], ["Free demo", "#demo"]].map(([label, href]) => (
              <a key={href} href={href} className="text-ink no-underline decoration-cobalt decoration-3 underline-offset-6 hover:underline">{label}</a>
            ))}
          </nav>
          <a href="#contact" className="brand-btn">Contact</a>
        </div>
      </div>

      <section id="top" data-s="story" className="st-story">
        <header data-s="hero" className="st-hero">
          <div data-s="fold" className="st-copy px-4">
            <h1 className="display st-h1" aria-label="We don’t just build websites. We build systems that grow businesses.">
              <span aria-hidden>
                <span className="st-line mb-[.2em] text-[.53em]"><span>We don&rsquo;t just build websites.</span></span>
                <span className="st-line is-two"><span>We build systems</span></span>
                <span className="st-line is-three"><span><em>that grow</em></span></span>
                <em data-s="row" className="st-row">
                  {LAST.map((part, k) => [...part].map((c, i) => <span key={`${k}-${i}`} data-l className={k ? "" : "st-wide"}>{c}</span>))}
                  {Object.entries(icons).map(([name, rows]) => (
                    <span key={name} data-s="icon" className="st-icon">
                      <svg viewBox="0 0 9 9" shapeRendering="crispEdges">
                        {rows.split(" ").flatMap((row, y) => [...row].map((c, x) => c !== "." && <rect key={`${x}-${y}`} x={x} y={y} width="1.02" height="1.02" fill={palette[c]} />))}
                      </svg>
                    </span>
                  ))}
                </em>
              </span>
            </h1>
            <div className="st-more mt-4 flex flex-col items-center gap-5">
              <p className="max-w-[36em] leading-snug text-balance md:text-lg">Scale Media X is a creative marketing agency with {experience} years of experience. We connect ads, websites and automation into one system that keeps bringing customers to your business.</p>
              <div ref={button}><HoverButton href="#demo">See your free demo</HoverButton></div>
            </div>
          </div>
          <span data-s="plane" className="st-sprite st-plane" style={sprite("plane")} />
        </header>

        <div className="st-stage">
          <div data-s="process" className="st-process">
            <h2 className="display"><Rise text="*From first" /><span className="st-w st-pop" style={css({ "--i": 2 })}><span className="st-chip" /></span> <Rise text="click *to customer," from={3} /><br /><Rise text="built *through one system" from={6} /></h2>
            <p className="st-pop mt-3" style={css({ "--i": 7 })}>Ads, website and automation, working as one.</p>
            <div className="st-pop mt-4" style={css({ "--i": 8.5 })}><HoverButton href="#services">See what we do</HoverButton></div>
          </div>

          <div aria-hidden>{storyCards.map((id) => <div key={id} data-s="card" className="st-card"><img src={`/assets/cards/${id}.webp`} alt="" width="560" height="740" /></div>)}</div>

          <div data-s="sky" className="st-sky">
            <div data-s="plate" className="st-plate" style={{ backgroundImage: `url("${skyPlate}")` }}>
              <video data-s="video" data-src={skyVideo} muted loop playsInline aria-hidden tabIndex={-1} onPlaying={(ev) => ev.currentTarget.classList.add("is-ready")} />
            </div>
            <span data-s="camera" className="st-sprite st-camera" style={sprite("camera")} />
            <p data-s="say" className="display st-say is-first"><Rise text="*Not *just pretty pages" /></p>
            <p data-s="say" className="display st-say is-last"><Rise text="*Real systems *that sell" from={4} /></p>
          </div>
          <div data-s="black" className="st-black" />

          <p className="sr-only">{LINES}</p>
          <div data-s="frame" aria-hidden className="st-frame display">
            <div data-s="turn" className="st-turn is-big">
              <p className="relative">
                <Label color="coral" r={-6} i={0} className="is-a">found on Google</Label>
                <Label color="yellow" r={5} i={2} className="is-b">seen on Instagram</Label>
                <Label color="sky" r={-4} i={4} className="is-c">India and the US</Label>
                <Rise text="*Growing brands" /><br /><Rise text="that move" from={2} /><em><Rise text="people." from={4} /></em>
              </p>
            </div>
            <div data-s="turn" className="st-turn">
              <p><Rise text="*Building" /><Tag color="yellow" r={-5} i={2}>fast</Tag><Rise text="*and" from={3} /><Tag color="sky" r={3} i={4}>findable</Tag><br /><Rise text="websites *and campaigns." from={5} /></p>
            </div>
            <div data-s="turn" className="st-turn">
              <p><Rise text="Every click *is *a" /><Tag color="coral" r={-5} i={4}>chance</Tag><br /><Rise text="*to start *a" from={5} /><Tag color="yellow" r={3} i={8}>conversation</Tag><br /><Rise text="*and *a" from={9} /><Tag color="sky" r={-6} i={11}>sale.</Tag></p>
            </div>
            <div data-s="turn" className="st-turn is-long">
              <p><Rise text="We bring design, search, ads *and stories together *to turn *attention *into" gap={0.7} /><em><Rise text="customers." from={10} /></em></p>
            </div>
          </div>

          <button data-s="next" type="button" aria-label="Scroll down" className="st-next" onClick={() => story.current?.next()}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 4v16M5 13l7 7 7-7" /></svg>
          </button>
        </div>
      </section>

      {/* Shown only to visitors who ask for less motion. */}
      <section aria-hidden className="st-end display">{LINES}</section>

      <div className="relative z-10 border-y-3 border-ink bg-yellow py-4 text-ink [--line:currentColor]">
        <ScrollVelocity
          velocity={55}
          numCopies={4}
          scrollerClassName="display !tracking-tight !drop-shadow-none"
          fontSize="clamp(1.3rem, 2.2vw, 2.2rem)"
          texts={[services.map((s) => (
            <span key={s.id} className="mr-[.5em]">
              {s.short ?? s.name}
              <Mark className="ml-[.5em] w-[.62em] align-[-.04em]" />
            </span>
          ))]}
        />
      </div>
    </div>
  );
}
