import { Reveal } from "./Reveal";
import { SERVICES } from "@/lib/content";

export function Services() {
  return (
    <section id="services" className="bg-cream py-28">
      <div className="container">
        <Reveal className="mx-auto mb-14 max-w-[620px] text-center">
          <span className="eyebrow">Our Craft</span>
          <h2 className="my-4 text-[clamp(2rem,4.5vw,3rem)]">
            Three disciplines, one hand
          </h2>
          <p className="text-mocha">
            Everything we make sits within these three specialisms — distinct in
            form, united by the same patient attention to detail.
          </p>
        </Reveal>

        <div className="grid gap-8 md:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.no} delay={i * 0.1}>
              <article className="group overflow-hidden rounded-md border border-sand bg-white transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_26px_50px_rgba(92,79,63,0.14)]">
                <div className="h-[300px] overflow-hidden">
                  <img
                    src={s.image}
                    alt={s.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.07]"
                  />
                </div>
                <div className="px-7 pb-9 pt-8">
                  <span className="font-serif text-lg italic text-rose">
                    {s.no}
                  </span>
                  <h3 className="mb-2 mt-1 text-2xl">{s.title}</h3>
                  <p className="text-sm text-mocha">{s.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
