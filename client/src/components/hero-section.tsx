import { useEffect, useState, useRef, useCallback } from "react";
import { ArrowDown, Briefcase, Download, Github, Instagram, Linkedin, Mail, MessageCircle, ScrollText } from "lucide-react";
import { Link } from "wouter";
import { SectionBackground } from "@/components/section-background";

const roles = [
  "Software Developer",
  "Backend Engineer",
  "Data Analyst",
  "Creative Problem Solver",
];

const profileImages = ["/assets/me2.png", "/assets/me22.jpeg"];

export function HeroSection({ setActiveSection }: { setActiveSection?: (s: string) => void }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [imgIndex, setImgIndex] = useState(0);
  const [imgFade, setImgFade] = useState(true);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setImgFade(false);
      setTimeout(() => {
        setImgIndex((prev) => (prev + 1) % profileImages.length);
        setImgFade(true);
      }, 400);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    const tick = () => {
      const currentRole = roles[roleIndex];

      if (isPaused) {
        timeout = setTimeout(() => {
          setIsPaused(false);
          setIsDeleting(true);
        }, 2000);
        return;
      }

      if (isDeleting) {
        if (displayText.length === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        } else {
          timeout = setTimeout(() => {
            setDisplayText((prev) => prev.slice(0, -1));
          }, 40);
        }
      } else {
        if (displayText.length === currentRole.length) {
          setIsPaused(true);
        } else {
          timeout = setTimeout(() => {
            setDisplayText(currentRole.slice(0, displayText.length + 1));
          }, 80);
        }
      }
    };

    timeout = setTimeout(tick, isPaused ? 100 : isDeleting ? 30 : 60);

    return () => clearTimeout(timeout);
  }, [roleIndex, displayText, isDeleting, isPaused]);

  const handleMouse = useCallback((e: MouseEvent) => {
    mouseRef.current = {
      x: (e.clientX / window.innerWidth - 0.5) * 2,
      y: (e.clientY / window.innerHeight - 0.5) * 2,
    };
  }, []);

  useEffect(() => {
    const animate = () => {
      if (parallaxRef.current) {
        const x = mouseRef.current.x * 15;
        const y = mouseRef.current.y * 15;
        parallaxRef.current.style.transform = `translate(${x}px, ${y}px)`;
      }
      rafRef.current = requestAnimationFrame(animate);
    };
    window.addEventListener("mousemove", handleMouse);
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      window.removeEventListener("mousemove", handleMouse);
      cancelAnimationFrame(rafRef.current);
    };
  }, [handleMouse]);

  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <SectionBackground variant="hero" />

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink/60 pointer-events-none" />

      <div className="relative z-10 mx-auto w-full" style={{ maxWidth: 1440, padding: "0 clamp(1rem, 5vw, 4rem)" }}>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center min-h-screen py-32">
          <div className="space-y-8">
            <div className="space-y-2 reveal visible">
              <p className="text-ember font-handwritten text-lg animate-fade-in opacity-0" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
                Hello, I'm
              </p>
              <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl font-bold leading-[1.1]">
                <span className="block animate-slide-up opacity-0" style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}>
                  Boniface
                </span>
                <span className="block text-gradient-warm animate-slide-up opacity-0" style={{ animationDelay: "0.6s", animationFillMode: "forwards" }}>
                  Onoyima
                </span>
              </h1>
            </div>

            <div className="h-12 animate-fade-in opacity-0" style={{ animationDelay: "0.8s", animationFillMode: "forwards" }}>
              <span className="font-display text-2xl sm:text-3xl text-stone">
                <span>{displayText}</span>
                <span className="inline-block w-0.5 h-8 bg-ember ml-1 animate-blink align-middle" />
              </span>
            </div>

            <p className="text-lg text-stone max-w-xl leading-relaxed animate-fade-in opacity-0"
              style={{ animationDelay: "1s", animationFillMode: "forwards" }}>
              Crafting robust backend systems, elegant frontends, and cross-platform solutions
              with modern technology. Turning complex problems into seamless digital experiences.
            </p>

            <div className="flex flex-wrap gap-4 pt-4 animate-slide-up opacity-0"
              style={{ animationDelay: "1.2s", animationFillMode: "forwards" }}>
              <button
                onClick={() => scrollTo("#contact")}
                className="btn-primary group"
              >
                <Briefcase className="w-5 h-5 transition-transform duration-500 group-hover:rotate-12" />
                <span>Hire Me</span>
              </button>
              <button
                onClick={() => scrollTo("#projects")}
                className="btn-outline group"
              >
                <ScrollText className="w-5 h-5" />
                <span>View Work</span>
              </button>
              <Link href="/resume" className="btn-outline group border-stone/30 text-stone hover:border-ember">
                <Download className="w-5 h-5 transition-transform duration-500 group-hover:-translate-y-1" />
                <span>Resume</span>
              </Link>
            </div>

            <div className="flex items-center gap-6 pt-4 animate-fade-in opacity-0"
              style={{ animationDelay: "1.4s", animationFillMode: "forwards" }}>
              {["PHP", "Laravel", "React", "TypeScript", "Python", "Java"].map((tech) => (
                <span
                  key={tech}
                  className="text-sm font-mono text-stone/50 hover:text-ember transition-colors duration-500 cursor-default"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-4 pt-6 animate-fade-in opacity-0"
              style={{ animationDelay: "1.6s", animationFillMode: "forwards" }}>
              <a href="https://github.com/onoyima" target="_blank" rel="noopener noreferrer"
                className="w-11 h-11 rounded-xl border border-shadow flex items-center justify-center
                  text-stone hover:text-ember hover:border-ember/50 transition-all duration-500 hover:scale-110 hover:-translate-y-1"
                title="GitHub">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://github.com/bonifaze" target="_blank" rel="noopener noreferrer"
                className="w-11 h-11 rounded-xl border border-shadow flex items-center justify-center
                  text-stone hover:text-ember hover:border-ember/50 transition-all duration-500 hover:scale-110 hover:-translate-y-1"
                title="GitHub">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com/in/boniface-onoyima-47b764287" target="_blank" rel="noopener noreferrer"
                className="w-11 h-11 rounded-xl border border-shadow flex items-center justify-center
                  text-stone hover:text-sage hover:border-sage/50 transition-all duration-500 hover:scale-110 hover:-translate-y-1"
                title="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://wa.me/2348168438930" target="_blank" rel="noopener noreferrer"
                className="w-11 h-11 rounded-xl border border-shadow flex items-center justify-center
                  text-stone hover:text-clay hover:border-clay/50 transition-all duration-500 hover:scale-110 hover:-translate-y-1"
                title="WhatsApp">
                <MessageCircle className="w-5 h-5" />
              </a>
              <a href="https://instagram.com/clintonfaze" target="_blank" rel="noopener noreferrer"
                className="w-11 h-11 rounded-xl border border-shadow flex items-center justify-center
                  text-stone hover:text-honey hover:border-honey/50 transition-all duration-500 hover:scale-110 hover:-translate-y-1"
                title="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="mailto:clintonfaze@gmail.com"
                className="w-11 h-11 rounded-xl border border-shadow flex items-center justify-center
                  text-stone hover:text-ember hover:border-ember/50 transition-all duration-500 hover:scale-110 hover:-translate-y-1"
                title="Email">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div ref={parallaxRef} className="hidden lg:flex items-center justify-center will-change-transform">
            <div className="relative">
              <div className="relative w-[400px] h-[500px] rounded-3xl bg-gradient-ember/10 animate-float-slow
                flex items-center justify-center p-2 shadow-2xl shadow-ember/10">
                <div className="w-full h-full rounded-2xl bg-midnight overflow-hidden border-2 border-ember/20
                  shadow-inner shadow-ember/10 relative">
                  <img
                    src={profileImages[imgIndex]}
                    alt="Boniface Onoyima"
                    className={`w-full h-full object-cover scale-110 hover:scale-125 transition-all duration-1000 ${
                      imgFade ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight/40 via-transparent to-transparent" />
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-ember rounded-2xl rotate-12
                flex items-center justify-center animate-float shadow-lg shadow-ember/20"
                style={{ animationDelay: "1s" }}>
                <span className="font-bold font-display text-ink text-lg">5+</span>
              </div>
              <div className="absolute -bottom-2 -left-4 w-20 h-20 bg-midnight border border-ember/20 rounded-2xl -rotate-6
                flex items-center justify-center animate-float shadow-lg"
                style={{ animationDelay: "2s" }}>
                <span className="text-center">
                  <span className="block font-bold font-display text-ember text-sm">20+</span>
                  <span className="block text-[10px] text-stone">Projects</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={() => scrollTo("#about")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full border border-ember/30
          flex items-center justify-center text-ember hover:bg-ember hover:text-ink
          transition-all duration-500 hover:scale-110 animate-bounce-gentle group"
      >
        <ArrowDown className="w-5 h-5 transition-transform duration-500 group-hover:translate-y-1" />
      </button>
    </section>
  );
}
