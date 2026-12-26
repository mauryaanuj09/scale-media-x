import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { system } from "../data";
import { experience } from "../work";

const steps = [
  { title: "Build", text: "A website that explains your business in seconds and makes it easy to contact you.", place: "md:col-start-1 md:mt-0" },
  { title: "Bring", text: "SEO, ads and media that put you in front of people who already need what you sell.", place: "md:col-start-2 md:mt-40" },
  { title: "Convert", text: "Forms, WhatsApp and follow-up that move a visitor to an enquiry, a booking or an order.", place: "md:col-start-3 md:mt-80" },
];

export function What() {
  const ref = useRef<HTMLDivElement>(null);
  const calm = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 70%"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 80, damping: 24 });
  const draw = useTransform(smooth, (v) => (calm ? 1 : v));

  return (
    <section id="what" className="wrap overflow-clip pt-[clamp(5rem,10vw,10rem)] pb-[clamp(4rem,8vw,8rem)]">
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-9 pr-2 md:flex-nowrap">
        <h2 className="display headline max-w-[14em]">We take businesses from <em>hard to find</em> to <em>easy to choose.</em></h2>
        <motion.p
          className="brand-card display flex shrink-0 items-center gap-4 bg-yellow px-5 py-4 lg:gap-5 lg:px-7 lg:py-5"
          initial={calm ? false : { scale: 1.7, rotate: 14, opacity: 0 }}
          animate={calm ? { rotate: -4 } : undefined}
          whileInView={calm ? undefined : { scale: 1, rotate: -4, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ type: "spring", stiffness: 210, damping: 15, delay: 0.15, opacity: { duration: 0.15, delay: 0.15 } }}
        >
          <span className="text-[clamp(4.2rem,8vw,8rem)] leading-[.85]">{experience}</span>{" "}
          <span className="text-[clamp(1.25rem,2vw,1.95rem)]">years of <span className="block">experience</span></span>
        </motion.p>
      </div>

      <div ref={ref} className="relative mt-14 md:mt-24">
        <svg aria-hidden viewBox="0 0 1200 560" preserveAspectRatio="none" className="pointer-events-none absolute -inset-x-[5vw] top-0 hidden h-full w-[calc(100%+10vw)] md:block">
          <motion.path style={{ pathLength: draw }} d="M-40 40 C 260 60 180 300 420 270 C 640 240 620 90 500 130 C 400 170 560 430 800 420 C 1000 410 1080 440 1260 540" fill="none" stroke="var(--color-cobalt)" strokeWidth="46" strokeLinecap="round" />
        </svg>
        <ol className="relative grid gap-5 md:grid-cols-3 md:gap-8">
          {steps.map((s) => (
            <li key={s.title} className={`brand-card self-start bg-paper p-7 lg:p-9 ${s.place}`}>
              <h3 className="display text-[clamp(1.8rem,3vw,3.1rem)]">{s.title}</h3>
              <p className="mt-4 max-w-[26em]">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-20 grid gap-10 md:mt-32 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <div>
          <h3 className="display text-[clamp(1.7rem,3.2vw,3.3rem)]">One system. <em>Six parts that work together.</em></h3>
          <p className="mt-5 max-w-[30em] text-lg">For example: a catalog website for wholesalers, where every enquiry lands straight on WhatsApp.</p>
        </div>
        <ul className="grid gap-5 pr-2 sm:grid-cols-2">
          {system.map((s) => (
            <li key={s.name} className="brand-card flex min-h-40 flex-col justify-end p-5" style={{ background: `var(--color-${s.color})` }}>
              <h4 className="display text-[1.35rem]">{s.name}</h4>
              <p className="mt-1.5 leading-snug">{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
