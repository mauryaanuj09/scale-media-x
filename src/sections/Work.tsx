import { HoverButton } from "../components/HoverButton";
import { count, delivered, work } from "../work";

/* Homepage: a look at a few projects. All of them are on work.html. */
export function Work() {
  const some = work.filter((p) => p.home);
  if (!some.length) return null;
  return (
    <section id="work" className="wrap bg-sky py-[clamp(4.5rem,8vw,8rem)]">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-7">
        <h2 className="display headline">{delivered} projects delivered. <em className="block">Yours next?</em></h2>
        <HoverButton href="./work.html">{work.length > 1 ? `See ${count} of them` : "See our work"}</HoverButton>
      </div>
      <ul className="mt-10 grid gap-x-7 gap-y-8 pr-2 md:mt-14 md:grid-cols-3">
        {some.map((p) => (
          <li key={p.id}>
            <a href={`./work.html#${p.id}`} className="brand-card group flex h-full flex-col overflow-hidden bg-paper text-ink no-underline">
              <span className="block overflow-hidden border-b-3 border-ink bg-mist"><img src={`/assets/work/${p.id}.webp`} alt={p.cover} width="1200" height="900" loading="lazy" className="block aspect-[4/3] h-auto w-full object-cover transition-transform duration-500 ease-out-soft motion-safe:group-hover:scale-[1.04]" /></span>
              <span className="block p-5">
                <span className="display block text-[1.5rem]">{p.name}</span>
                <span className="mt-1.5 block leading-snug font-semibold text-cobalt">{p.tags.join(", ")}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
