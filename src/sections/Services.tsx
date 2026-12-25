import { Mark } from "../components/Logo";
import ScrollStack, { ScrollStackItem } from "../components/reactbits/ScrollStack";
import { services, type Service, type Tone } from "../services";

const tones: Record<Tone, string> = {
  cobalt: "on-dark ![background:var(--color-cobalt)] ![color:#fff]",
  yellow: "![background:var(--color-yellow)] ![color:var(--color-ink)]",
  sky: "![background:var(--color-sky)] ![color:var(--color-ink)]",
  coral: "![background:var(--color-coral)] ![color:var(--color-ink)]",
  navy: "on-dark ![background:var(--color-ink)] ![color:#fff]",
};

const order = Object.keys(tones) as Tone[];
const words = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"];
const count = words[services.length] ?? String(services.length);

/* A service without its own drawing below shows its photo, or our X. */
const picture = (s: Service) => art[s.id] ?? (s.photo
  ? <img src={s.photo} alt="" loading="lazy" className="absolute inset-0 size-full rotate-2 rounded-lg object-cover" />
  : <Mark className="absolute top-1/2 left-1/2 w-3/5 -translate-1/2" />);

/* Small drawings of what each service produces, by service id. */
const art: Partial<Record<string, React.ReactNode>> = {
  website: (
    <>
      <img src="/assets/shots/realestate.jpg" alt="" loading="lazy" className="absolute top-[6%] right-0 w-[78%] rotate-3 rounded-md" />
      <img src="/assets/shots/cafe.jpg" alt="" loading="lazy" className="absolute bottom-[4%] left-0 w-[70%] -rotate-3 rounded-md" />
    </>
  ),
  marketing: (
    <svg viewBox="0 0 400 300" className="absolute inset-0 size-full">
      <path d="M10 20h380l-70 74H80z" fill="var(--color-cobalt)" /><path d="M92 106h216l-48 74H140z" fill="var(--color-paper)" /><path d="M152 192h96l-20 88h-56z" fill="var(--color-yellow)" />
      <g fill="var(--color-ink)" fontSize="22" fontWeight="700" textAnchor="middle"><text x="200" y="65" fill="#fff">Visitors</text><text x="200" y="151">Enquiries</text><text x="200" y="240" fontSize="18">Sales</text></g>
    </svg>
  ),
  seo: (
    <div className="absolute inset-0 flex flex-col justify-center gap-3">
      <div className="flex items-center gap-3 rounded-full bg-paper px-5 py-3 font-bold"><svg viewBox="0 0 20 20" className="size-5 fill-none stroke-ink stroke-[2.4]"><circle cx="8.5" cy="8.5" r="5.5" /><path d="m13 13 5 5" /></svg>solar installer near me</div>
      <div className="rounded-lg bg-ink p-5 text-white"><b className="text-xl">Your business</b><p className="leading-snug">The first name a buyer sees.</p></div>
      <div className="h-13 rounded-lg bg-paper/55" /><div className="h-13 w-4/5 rounded-lg bg-paper/35" />
    </div>
  ),
  ads: (
    <div className="absolute inset-0">
      <div className="absolute top-[4%] left-[4%] w-[48%] -rotate-4 overflow-hidden rounded-lg bg-paper text-ink"><img src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=500&h=420&q=70" alt="" loading="lazy" className="aspect-[6/5] w-full object-cover" /><p className="flex flex-wrap justify-between gap-x-2 px-2.5 py-2 text-sm leading-snug font-bold sm:px-4 sm:py-3 sm:text-base">Test drive <span className="text-cobalt">Book</span></p></div>
      <div className="absolute right-[3%] bottom-[2%] w-[48%] rotate-3 overflow-hidden rounded-lg bg-paper text-ink"><img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=500&h=420&q=70" alt="" loading="lazy" className="aspect-[6/5] w-full object-cover" /><p className="flex flex-wrap justify-between gap-x-2 px-2.5 py-2 text-sm leading-snug font-bold sm:px-4 sm:py-3 sm:text-base">Weekend stay <span className="text-cobalt">Reserve</span></p></div>
    </div>
  ),
  media: (
    <div className="absolute inset-0 flex items-center justify-center gap-3">
      {["1596040033229-a9821ebd058d", "1441986300917-64674bd600d8", "1504328345606-18bbc8c9d7d1"].map((id, i) => (
        <div key={id} className={`relative aspect-[9/16] w-[31%] overflow-hidden rounded-xl ${i === 1 ? "" : "translate-y-5"}`}>
          <img src={`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=360&h=640&q=70`} alt="" loading="lazy" className="size-full object-cover" />
          <svg viewBox="0 0 20 20" className="absolute bottom-3 left-3 size-6 fill-paper"><path d="M5 3l12 7-12 7z" /></svg>
        </div>
      ))}
    </div>
  ),
};

export function Services() {
  return (
    <section id="services" className="bg-mist pt-[clamp(4.5rem,8vw,8rem)] pb-16">
      <div className="wrap mb-10 grid items-end gap-6 md:mb-14 md:grid-cols-[1.6fr_1fr]">
        <h2 className="display headline">{count} services, <em>one team.</em></h2>
        <p className="max-w-[28em] text-lg md:justify-self-end">Take one, or let us run all {count.toLowerCase()} together. Every service feeds the next, so nothing you spend works alone.</p>
      </div>
      <ScrollStack useWindowScroll smoothScroll={false} stackPosition="9%" itemStackDistance={16} itemDistance={80} itemScale={0.025} baseScale={0.88} dimAmount={0.06} holdDistance={60}>
        {services.map((s, i) => (
          <ScrollStackItem key={s.id} style={{ boxShadow: "none" }} itemClassName={`!h-auto min-h-[70svh] !rounded-2xl !border-3 !border-ink !p-0 ${tones[s.tone ?? order[i % order.length]]}`}>
            <article className="grid min-h-[70svh] gap-6 p-6 sm:p-9 md:grid-cols-[1.15fr_1fr] md:gap-12 lg:p-14">
              <div className="flex flex-col">
                <h3 className="display text-[clamp(1.9rem,4.1vw,4.3rem)]">{s.name}</h3>
                <p className="mt-4 max-w-[24em] text-[clamp(1.1rem,1.5vw,1.45rem)] leading-snug">{s.line}</p>
                <ul className="mt-6 grid gap-x-8 md:mt-auto lg:grid-cols-2">
                  {s.includes.map((x) => <li key={x} className="border-t border-current/30 py-2.5 font-semibold">{x}</li>)}
                </ul>
              </div>
              <div aria-hidden className="relative min-h-52 sm:min-h-72">{picture(s)}</div>
            </article>
          </ScrollStackItem>
        ))}
      </ScrollStack>
    </section>
  );
}
