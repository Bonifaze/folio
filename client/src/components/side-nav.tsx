import { Github, Instagram, Linkedin, Mail, MessageCircle } from "lucide-react";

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

const socialLinks = [
  { icon: <Github className="w-4 h-4" />, href: "https://github.com/bonifaze", label: "GitHub", hoverColor: "hover:text-ember hover:border-ember/50" },
  { icon: <Linkedin className="w-4 h-4" />, href: "https://linkedin.com/in/boniface-onoyima-47b764287", label: "LinkedIn", hoverColor: "hover:text-sage hover:border-sage/50" },
  { icon: <MessageCircle className="w-4 h-4" />, href: "https://wa.me/2348168438930", label: "WhatsApp", hoverColor: "hover:text-clay hover:border-clay/50" },
  { icon: <Instagram className="w-4 h-4" />, href: "https://instagram.com/clintonfaze", label: "Instagram", hoverColor: "hover:text-honey hover:border-honey/50" },
  { icon: <Mail className="w-4 h-4" />, href: "mailto:clintonfaze@gmail.com", label: "Email", hoverColor: "hover:text-ember hover:border-ember/50" },
];

interface Props {
  activeSection: string;
}

export function SideNav({ activeSection }: Props) {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <nav className="fixed left-4 sm:left-6 lg:left-8 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-center gap-3">
        {navLinks.map((link) => (
          <button
            key={link.href}
            onClick={() => scrollTo(link.href)}
            className="group relative flex items-center justify-center"
            title={link.label}
          >
            <span
              className={`block rounded-full transition-all duration-500 ${
                activeSection === link.href.slice(1)
                  ? "w-3 h-3 bg-ember shadow-lg shadow-ember/40"
                  : "w-2 h-2 bg-stone/40 hover:w-2.5 hover:h-2.5 hover:bg-ember/60"
              }`}
            />
            <span className="absolute left-full ml-3 px-2.5 py-1 rounded-lg bg-midnight border border-shadow text-xs text-stone whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              {link.label}
            </span>
          </button>
        ))}
      </nav>

      <nav className="fixed right-4 sm:right-6 lg:right-8 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-center gap-3">
        {socialLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-9 h-9 rounded-xl border border-shadow flex items-center justify-center text-stone ${link.hoverColor} transition-all duration-500 hover:scale-110 hover:-translate-y-0.5`}
            title={link.label}
          >
            {link.icon}
          </a>
        ))}
      </nav>

      <nav className="fixed bottom-0 left-0 right-0 z-40 flex md:hidden items-center justify-around px-4 py-3 bg-background/95 backdrop-blur-xl border-t border-border">
        <div className="flex items-center gap-4">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className="group relative flex items-center justify-center"
              title={link.label}
            >
              <span
                className={`block rounded-full transition-all duration-500 ${
                  activeSection === link.href.slice(1)
                    ? "w-3 h-3 bg-ember shadow-lg shadow-ember/40"
                    : "w-2 h-2 bg-stone/40 hover:bg-ember/60"
                }`}
              />
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3 pl-4 border-l border-border">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-8 h-8 rounded-lg border border-shadow flex items-center justify-center text-stone ${link.hoverColor} transition-all duration-500`}
              title={link.label}
            >
              {link.icon}
            </a>
          ))}
        </div>
      </nav>
    </>
  );
}
