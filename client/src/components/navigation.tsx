import { useState, useEffect, useCallback } from "react";
import { Menu, X, Sun, Moon, FileText } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";
import { Link } from "wouter";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

interface Props {
  activeSection: string;
}

export function Navigation({ activeSection }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = useCallback((href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setMobileOpen(false);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 theme-transition ${
          scrolled
            ? "bg-background/95 backdrop-blur-xl border-b border-border shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto w-full" style={{ maxWidth: 1440, padding: "0 clamp(1rem, 5vw, 4rem)" }}>
          <div className="flex items-center justify-between h-20">
            <button onClick={() => scrollTo("#home")} className="group flex items-center gap-3">
              <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-ember/40
                transition-transform duration-500 group-hover:scale-110 group-hover:border-ember flex-shrink-0">
                <img src="/assets/me2.png" alt="Boniface" className="w-full h-full object-cover" />
              </div>
              <span className="hidden sm:block font-display text-xl font-bold tracking-wide theme-transition">
                Boniface<span className="text-[var(--ember)] ml-0.5">.</span>
              </span>
            </button>

            <div className="flex items-center gap-1">
              <div className="hidden lg:flex items-center gap-1">
                {navLinks.map((link) => (
                  <button
                    key={link.href}
                    onClick={() => scrollTo(link.href)}
                    className={`relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-500 ${
                      activeSection === link.href.slice(1)
                        ? "text-[var(--ember)]"
                        : "text-stone hover:text-foreground"
                    }`}
                  >
                    {activeSection === link.href.slice(1) && (
                      <span className="absolute inset-0 bg-[var(--ember)]/10 rounded-full animate-scale-in" />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </button>
                ))}
              </div>

              <Link
                href="/resume"
                className="hidden lg:flex px-4 py-2 text-sm font-medium text-stone hover:text-ember rounded-full
                  transition-all duration-500 items-center gap-1.5 border border-border hover:border-ember/50 ml-1"
              >
                <FileText className="w-3.5 h-3.5" />
                Resume
              </Link>

              <button
                onClick={toggle}
                className="w-10 h-10 rounded-xl border border-border flex items-center justify-center
                  hover:border-ember/50 text-stone hover:text-ember transition-all duration-500 hover:scale-110 ml-2"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden w-10 h-10 rounded-xl border border-border flex items-center justify-center
                  hover:border-ember/50 transition-all duration-500"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        <div
          className={`lg:hidden transition-all duration-500 overflow-hidden ${
            mobileOpen ? "max-h-[700px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-background/95 backdrop-blur-xl border-t border-border px-4 py-6 space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className={`block w-full text-left px-6 py-3 rounded-xl text-base font-medium transition-all duration-500 ${
                  activeSection === link.href.slice(1)
                    ? "bg-[var(--ember)]/10 text-[var(--ember)]"
                    : "text-stone hover:bg-muted hover:text-foreground"
                }`}
              >
                {link.label}
              </button>
            ))}
            <Link
              href="/resume"
              className="block w-full text-left px-6 py-3 rounded-xl text-base font-medium text-stone hover:bg-muted hover:text-foreground transition-all duration-500"
            >
              Resume
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
}
