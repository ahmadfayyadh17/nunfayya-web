import { motion, type Variants } from "motion/react";
import { Button } from "@/components/ui/button";

const container: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.18, delayChildren: 0.3 },
  },
};

const item: Variants = {
  hidden: { y: 24, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.7, ease: "easeOut" } },
};

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-screen items-center justify-center overflow-hidden text-center text-cream"
    >
      <div
        className="absolute inset-0 z-0 scale-105 bg-cover bg-center"
        style={{
          backgroundColor: "#3A322A",
          backgroundImage:
            "url('https://images.unsplash.com/photo-1594552072238-b8a33785b261?q=80&w=2000&auto=format&fit=crop')",
        }}
        aria-hidden
      />
      <div
        className="absolute inset-0 z-10"
        style={{
          background:
            "linear-gradient(180deg, rgba(58,50,42,.45) 0%, rgba(58,50,42,.35) 45%, rgba(58,50,42,.65) 100%)",
        }}
        aria-hidden
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative z-20 max-w-[760px] px-6"
      >
        <motion.span variants={item} className="eyebrow !text-cream/80">
          Bespoke Atelier · Kuala Lumpur
        </motion.span>
        <motion.h1
          variants={item}
          className="my-6 text-[clamp(2.8rem,7vw,5.4rem)] font-medium"
        >
          Where every thread tells a{" "}
          <em className="italic text-blush">love story</em>
        </motion.h1>
        <motion.p
          variants={item}
          className="mx-auto mb-10 max-w-[520px] text-base font-light text-cream/90"
        >
          Nunfayya is a Malaysian house of couture, crafting wedding gowns,
          bespoke fashion and fine embroidery — made entirely by hand, for the
          woman who wears her own story.
        </motion.p>
        <motion.div
          variants={item}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <Button asChild variant="ghost">
            <a href="#gallery">View the Collection</a>
          </Button>
          <Button asChild>
            <a href="#contact">Book a Fitting</a>
          </Button>
        </motion.div>
      </motion.div>

      <span className="scroll-cue absolute bottom-8 left-1/2 z-20 -translate-x-1/2 text-[0.65rem] uppercase tracking-[0.3em] text-cream/75">
        Scroll
      </span>
    </section>
  );
}
