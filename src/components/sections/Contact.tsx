import { Reveal } from "./Reveal";
import { Button } from "@/components/ui/button";
import { CONTACT } from "@/lib/content";

export function Contact() {
  return (
    <section id="contact" className="bg-espresso pt-28 text-cream">
      <div className="container">
        <div className="grid items-start gap-12 md:grid-cols-[1.1fr_1fr] md:gap-16">
          <Reveal>
            <span className="eyebrow !text-clay">Visit the Atelier</span>
            <h2 className="my-4 text-[clamp(2rem,4.5vw,3rem)] text-cream">
              Let us begin your fitting
            </h2>
            <p className="mb-10 max-w-[420px] text-cream/80">
              Appointments are private and by reservation only, so we can give
              your commission our full attention. Tell us a little about your
              occasion and we will be in touch.
            </p>

            <Detail label="Studio">{CONTACT.studio}</Detail>
            <Detail label="Hours">{CONTACT.hours}</Detail>
            <Detail label="Enquiries">
              <a
                href={`mailto:${CONTACT.email}`}
                className="border-b border-clay/40"
              >
                {CONTACT.email}
              </a>{" "}
              ·{" "}
              <a
                href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
                className="border-b border-clay/40"
              >
                {CONTACT.phone}
              </a>
            </Detail>

            <div className="mt-3 flex gap-6">
              {CONTACT.socials.map((s) => (
                <a
                  key={s}
                  href="#"
                  className="text-xs uppercase tracking-[0.14em] text-clay transition-colors hover:text-cream"
                >
                  {s}
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form
              className="flex flex-col gap-4"
              onSubmit={(e) => e.preventDefault()}
            >
              <Field placeholder="Your name" required />
              <Field type="email" placeholder="Email address" required />
              <Field placeholder="Occasion (e.g. wedding, reception)" />
              <textarea
                rows={4}
                placeholder="Tell us about what you have in mind"
                className="rounded border border-clay/30 bg-cream/[0.06] px-4 py-3 text-sm font-light text-cream placeholder:text-cream/50 focus:border-clay focus:outline-none"
              />
              <Button
                type="submit"
                variant="secondary"
                className="self-start bg-cream text-espresso hover:bg-blush"
              >
                Request an Appointment
              </Button>
            </form>
          </Reveal>
        </div>

        <footer className="mt-20 border-t border-clay/20 py-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <a href="#home" className="font-serif text-[1.4rem] text-cream">
              Nunfayya<span className="text-rose">.</span>
            </a>
            <small className="text-xs text-cream/55">
              © {new Date().getFullYear()} Nunfayya Atelier · Bespoke bridal &amp;
              couture · Made by hand in Kuala Lumpur
            </small>
          </div>
        </footer>
      </div>
    </section>
  );
}

function Detail({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-6">
      <h4 className="mb-1 font-sans text-[0.72rem] font-normal uppercase tracking-[0.22em] text-clay">
        {label}
      </h4>
      <p className="text-base text-cream">{children}</p>
    </div>
  );
}

function Field(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className="rounded border border-clay/30 bg-cream/[0.06] px-4 py-3 text-sm font-light text-cream placeholder:text-cream/50 focus:border-clay focus:outline-none"
    />
  );
}
