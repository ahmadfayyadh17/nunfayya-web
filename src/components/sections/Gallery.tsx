import { Reveal } from "./Reveal";
import { Badge } from "@/components/ui/badge";
import { GALLERY } from "@/lib/content";

export function Gallery() {
  const loop = [...GALLERY, ...GALLERY];

  return (
    <section id="gallery" className="overflow-hidden bg-ivory py-28">
      <div className="container">
        <Reveal className="mx-auto mb-14 max-w-[620px] text-center">
          <span className="eyebrow">The Collection</span>
          <h2 className="my-4 text-[clamp(2rem,4.5vw,3rem)]">
            Pieces from the atelier
          </h2>
          <p className="text-mocha">
            A glimpse of recent commissions — bridal, couture and embroidered
            detail.
          </p>
        </Reveal>
      </div>

      <div className="pause-on-hover">
        <div className="flex w-max animate-scroll-x gap-6 px-[5%]">
          {loop.map((p, i) => (
            <article
              key={`${p.title}-${i}`}
              className="group relative h-[480px] w-[340px] flex-none overflow-hidden rounded-lg shadow-[0_12px_30px_rgba(92,79,63,0.12)] max-[560px]:h-[400px] max-[560px]:w-[270px]"
            >
              <img
                src={p.image}
                alt={p.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
              />
              <div className="absolute inset-x-0 bottom-0 translate-y-3 bg-gradient-to-t from-[rgba(58,50,42,0.78)] to-transparent px-6 pb-6 pt-9 text-cream opacity-90 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <Badge variant="secondary" className="mb-2 capitalize">
                  {p.cat}
                </Badge>
                <h4 className="text-xl">{p.title}</h4>
              </div>
            </article>
          ))}
        </div>
      </div>

      <p className="mt-10 text-center text-sm text-mocha">
        Hover to pause · Each piece is made to order
      </p>
    </section>
  );
}
