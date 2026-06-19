import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="about" className="bg-ivory py-28">
      <div className="container grid items-center gap-12 md:grid-cols-2 md:gap-[4.5rem]">
        <Reveal className="relative">
          <img
            src="https://images.unsplash.com/photo-1606902965551-dce093cda6e7?q=80&w=1400&auto=format&fit=crop"
            alt="Hands working on delicate embroidery in the atelier"
            className="h-[420px] w-full rounded object-cover md:h-[560px]"
          />
          <div className="absolute -bottom-6 -left-6 rounded bg-cream px-7 py-6 shadow-[0_18px_40px_rgba(92,79,63,0.12)]">
            <span className="block font-serif text-[2.4rem] leading-none text-espresso">
              12
            </span>
            <small className="text-[0.7rem] uppercase tracking-[0.2em] text-mocha">
              Years of Handcraft
            </small>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <span className="eyebrow">The Atelier</span>
          <h2 className="my-4 text-[clamp(1.9rem,4vw,2.8rem)]">
            A quiet studio, devoted to the handmade
          </h2>
          <p className="mb-5 text-espresso">
            Founded on a love of traditional Malay craftsmanship, Nunfayya began
            as a single workbench and a drawer of imported lace. Today it is a
            small atelier where each garment is drawn, draped and stitched
            in-house — never rushed, never repeated.
          </p>
          <p className="mb-5 text-espresso">
            We believe a wedding gown should feel like an heirloom from the first
            fitting. So we work closely with every bride, in soft, unhurried
            sessions, until the silhouette is unmistakably her own.
          </p>
          <p className="mt-6 font-serif text-2xl italic text-mocha">
            — Nunfayya, Founder &amp; Designer
          </p>
        </Reveal>
      </div>
    </section>
  );
}
