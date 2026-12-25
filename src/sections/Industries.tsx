import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { industries } from "../data";

export function Industries() {
  const [active, setActive] = useState(0);
  const now = industries[active];
  return (
    <section id="industries" className="wrap py-[clamp(4.5rem,9vw,9rem)]">
      <div className="grid items-end gap-6 md:grid-cols-[1.6fr_1fr]">
        <h2 className="display headline">Two countries. <em>Twelve industries.</em></h2>
        <p className="max-w-[28em] text-lg md:justify-self-end">We work with businesses across India and the US. A factory looks for dealers and a clinic looks for patients, so each industry gets its own path to a customer.</p>
      </div>

      <div className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-[1fr_24rem] xl:grid-cols-[1fr_30rem]">
        <ul className="border-t-2 border-ink">
          {industries.map((it, i) => (
            <li key={it.name} className="border-b border-ink/25">
              <button type="button" aria-expanded={i === active} onClick={() => setActive(i)} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}
                className={`block w-full px-3 py-4 text-left transition-[background-color,padding] duration-300 ${i === active ? "bg-yellow pl-6" : ""}`}>
                <span className="display block text-[clamp(1.2rem,2.1vw,2.1rem)]">{it.name}</span>
                <span className={`grid transition-[grid-template-rows] duration-400 ease-out-soft ${i === active ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <span className="overflow-hidden"><span className="block pt-2">{it.who}</span><b className="block lg:hidden">{it.deliver}</b></span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <div className="hidden lg:block">
          <figure className="brand-card on-dark sticky top-[14vh] bg-cobalt p-4">
            <div className="relative aspect-[4/5] overflow-hidden rounded-md">
              <AnimatePresence initial={false}>
                <motion.img key={now.name} src={now.photo} alt="" className="absolute inset-0 size-full object-cover"
                  initial={{ clipPath: "inset(100% 0 0 0)" }} animate={{ clipPath: "inset(0% 0 0 0)" }} exit={{ opacity: 0.99 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} />
              </AnimatePresence>
            </div>
            <figcaption className="min-h-28 pt-4 leading-tight">What we build for you<span className="mt-1 block text-[1.45rem] leading-[1.15] font-bold text-yellow">{now.deliver}</span></figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
