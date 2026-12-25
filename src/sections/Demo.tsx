import { useRef, useState, type FormEvent } from "react";
import { HoverButton } from "../components/HoverButton";
import FlexCarousel from "../components/reactbits/FlexCarousel";
import { demos } from "../data";

const items = demos.map((d) => ({ src: `/assets/shots/${d.id}.jpg`, title: d.title, alt: `${d.title} website template` }));

export function Demo() {
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [phone] = useState(() => matchMedia("(max-width: 767px)").matches);
  const move = (key: string) => stage.current?.querySelector("[aria-roledescription=carousel]")?.dispatchEvent(new KeyboardEvent("keydown", { key }));

  const go = (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const name = String(new FormData(ev.currentTarget).get("name") ?? "");
    try { sessionStorage.setItem("scalex-draft", JSON.stringify({ name })); } catch { /* the form still opens empty */ }
    // No template here: the form picks the industry from the business name.
    location.href = "/create.html";
  };

  return (
    <section id="demo" className="on-dark overflow-clip bg-cobalt pt-[clamp(4.5rem,8vw,8rem)] pb-[clamp(3rem,6vw,6rem)]">
      <div className="wrap">
        <h2 className="display headline max-w-[14em]">Most agencies send a proposal. <em className="block">We send your website.</em></h2>
        <div className="mt-8 grid items-end gap-6 lg:grid-cols-2">
          <p className="max-w-[32em] text-lg">Give us a name and what you do. We match it to a fitting design and open a working demo in minutes. Look at it, share it, then decide. The demo is free.</p>
          <form onSubmit={go} className="flex flex-col gap-3 sm:flex-row lg:justify-self-end">
            <label className="sr-only" htmlFor="biz">Your name or brand</label>
            <input id="biz" name="name" maxLength={48} autoComplete="organization" placeholder="Your name or brand" className="min-h-13 min-w-0 rounded-xl border-3 border-ink bg-paper px-5 text-ink placeholder:text-ink/65 sm:w-72" />
            <HoverButton type="submit">Create my demo</HoverButton>
          </form>
        </div>
      </div>
      <div ref={stage} className="mt-6 h-[62vw] max-h-[660px] min-h-[340px]">
        <FlexCarousel items={items} preset="liquid" intro="rise" cardHeight={phone ? 0.5 : 0.62} gap={phone ? 10 : 18} radius={8} captions={false} focusOnClick={false} captureWheel={false} autoplay interval={3.5}
          onChange={setActive} onSelect={(i) => (location.href = `/demo.html?template=${demos[i].id}`)} />
      </div>
      <div className="wrap flex items-center justify-center gap-3">
        <button type="button" aria-label="Previous design" onClick={() => move("ArrowLeft")} className="grid size-12 shrink-0 place-items-center rounded-xl border-3 border-ink bg-paper transition-colors hover:bg-yellow"><svg viewBox="0 0 20 20" className="size-5 fill-none stroke-ink stroke-[2.4]"><path d="M13 3l-7 7 7 7" /></svg></button>
        <a href={`/demo.html?template=${demos[active].id}`} className="w-[17em] text-center leading-tight font-bold text-white underline decoration-2 underline-offset-6">Open {demos[active].title} design</a>
        <button type="button" aria-label="Next design" onClick={() => move("ArrowRight")} className="grid size-12 shrink-0 place-items-center rounded-xl border-3 border-ink bg-paper transition-colors hover:bg-yellow"><svg viewBox="0 0 20 20" className="size-5 fill-none stroke-ink stroke-[2.4]"><path d="m7 3 7 7-7 7" /></svg></button>
      </div>
    </section>
  );
}
