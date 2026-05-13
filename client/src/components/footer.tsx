import { Github, Linkedin, Mail, Heart, MessageCircle, Instagram } from "lucide-react";

export function Footer() {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative bg-midnight border-t border-shadow">
      <div className="mx-auto w-full py-16" style={{ maxWidth: 1440, padding: "0 clamp(1rem, 5vw, 4rem)" }}>
        <div className="grid md:grid-cols-3 gap-12 lg:gap-16 mb-12">
          <div>
            <button
              onClick={() => scrollTo("#home")}
              className="flex items-center gap-3 mb-4 group"
            >
              <span className="w-10 h-10 rounded-full bg-gradient-ember flex items-center justify-center text-ink font-bold font-display text-lg transition-transform duration-500 group-hover:scale-110">
                B
              </span>
              <span className="font-display text-xl font-bold">
                Boniface<span className="text-ember/60">.</span>
              </span>
            </button>
            <p className="text-stone/60 text-sm leading-relaxed">
              Multi-talented software engineer crafting robust backend systems,
              intuitive frontends, and cross-platform solutions.
            </p>
          </div>

          <div>
            <h4 className="font-display text-lg font-bold mb-6">Quick Links</h4>
            <div className="space-y-3">
              {["About", "Skills", "Projects", "Experience", "Contact"].map((link) => (
                <button
                  key={link}
                  onClick={() => scrollTo(`#${link.toLowerCase()}`)}
                  className="block text-stone/60 hover:text-ember text-sm transition-colors duration-300"
                >
                  {link}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg font-bold mb-6">Connect</h4>
            <div className="flex gap-4">
              <a
                href="https://github.com/bonifaze"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-xl bg-ink border border-shadow flex items-center justify-center
                  text-stone hover:text-ember hover:border-ember/30 transition-all duration-500 hover:scale-110 hover-lift"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://github.com/onoyima"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-xl bg-ink border border-shadow flex items-center justify-center
                  text-stone hover:text-clay hover:border-clay/30 transition-all duration-500 hover:scale-110 hover-lift"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com/in/boniface-onoyima-47b764287"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-xl bg-ink border border-shadow flex items-center justify-center
                  text-stone hover:text-sage hover:border-sage/30 transition-all duration-500 hover:scale-110 hover-lift"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/2348168438930"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-xl bg-ink border border-shadow flex items-center justify-center
                  text-stone hover:text-ember hover:border-ember/30 transition-all duration-500 hover:scale-110 hover-lift"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com/clintonfaze"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-xl bg-ink border border-shadow flex items-center justify-center
                  text-stone hover:text-clay hover:border-clay/30 transition-all duration-500 hover:scale-110 hover-lift"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="mailto:clintonfaze@gmail.com"
                className="w-12 h-12 rounded-xl bg-ink border border-shadow flex items-center justify-center
                  text-stone hover:text-ember hover:border-ember/30 transition-all duration-500 hover:scale-110 hover-lift"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-shadow flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-stone/40 text-sm">
            &copy; {new Date().getFullYear()} Boniface Chikwado Onoyima. All rights reserved.
          </p>
          <p className="text-stone/40 text-sm flex items-center gap-1">
            Crafted with <Heart className="w-3.5 h-3.5 text-clay fill-clay/50 animate-pulse-glow" /> using modern web technologies
          </p>
        </div>
      </div>
    </footer>
  );
}
