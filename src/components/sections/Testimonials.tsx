import { Reveal } from "./Reveal";
import { TESTIMONIALS } from "@/lib/content";

type T = (typeof TESTIMONIALS)[number];

function Column({ items, dur }: { items: T[]; dur: number }) {
  const loop = [...items, ...items];
  return (
    <div
      className="flex flex-none basis-[320px] animate-scroll-y flex-col gap-6"
      style={{ ["--dur" as string]: `${dur}s` }}
    >
      {loop.map((t, i) => (
        <div
          key={`${t.name}-${i}`}
          className="rounded-2xl border border-sand bg-white px-7 py-8 shadow-[0_10px_26px_rgba(92,79,63,0.06)]"
        >
          <p className="font-serif text-lg italic leading-snug text-espresso">
            “{t.text}”
          </p>
          <div className="mt-5 flex items-center gap-3">
            <img
              src={t.image}
              alt={t.name}
              className="h-10 w-10 rounded-full object-cover"
            />
            <div>
              <div className="text-sm text-ink">{t.name}</div>
              <div className="text-xs text-mocha">{t.role}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Testimonials() {
  const cols = [
    TESTIMONIALS.slice(0, 2),
    TESTIMONIALS.slice(2, 4),
    TESTIMONIALS.slice(4, 6),
  ];
  const durs = [26, 32, 28];

  return (
    <section id="testimonials" className="bg-cream py-28">
      <div className="container">
        <Reveal className="mx-auto mb-14 max-w-[620px] text-center">
          <span className="eyebrow">Our Brides</span>
          <h2 className="my-4 text-[clamp(2rem,4.5vw,3rem)]">
            Words from those we have dressed
          </h2>
          <p className="text-mocha">
            The greatest compliment is a bride who feels entirely herself.
          </p>
        </Reveal>

        <div className="pause-on-hover mask-fade-y flex h-[560px] justify-center gap-6 overflow-hidden">
          <Column items={cols[0]} dur={durs[0]} />
          <div className="hidden md:block">
            <Column items={cols[1]} dur={durs[1]} />
          </div>
          <div className="hidden lg:block">
            <Column items={cols[2]} dur={durs[2]} />
          </div>
        </div>
      </div>
    </section>
  );
}
