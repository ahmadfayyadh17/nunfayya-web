import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { NAV_LINKS } from "@/lib/content";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-cream/90 py-3 shadow-[0_1px_0_rgba(140,122,99,0.15)] backdrop-blur-md"
            : "py-6"
        )}
      >
        <div className="container flex items-center justify-between">
          <a
            href="#home"
            className={cn(
              "font-serif text-[1.7rem] tracking-[0.18em] transition-colors",
              scrolled ? "text-espresso" : "text-cream"
            )}
          >
            Nunfayya<span className="text-rose">.</span>
          </a>

          <nav className="hidden md:block">
            <ul className="flex gap-10">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className={cn(
                      "group relative pb-1 text-xs uppercase tracking-[0.16em] transition-colors",
                      scrolled ? "text-espresso" : "text-cream"
                    )}
                  >
                    {l.label}
                    <span className="absolute bottom-0 left-0 h-px w-0 bg-current transition-all duration-300 group-hover:w-full" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <Button
            asChild
            variant="outline"
            size="sm"
            className="hidden md:inline-flex"
          >
            <a href="#contact">Book an Appointment</a>
          </Button>

          <button
            className="md:hidden"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
          >
            <Menu className={scrolled ? "text-espresso" : "text-cream"} />
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={cn(
          "fixed inset-0 z-[60] flex flex-col items-center justify-center gap-8 bg-cream transition-transform duration-500",
          open ? "translate-y-0" : "-translate-y-full"
        )}
      >
        <button
          className="absolute right-[6%] top-6 text-espresso"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
        >
          <X size={28} />
        </button>
        {NAV_LINKS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            className="font-serif text-3xl text-espresso"
          >
            {l.label}
          </a>
        ))}
      </div>
    </>
  );
}
