import { useRef, useEffect, useState } from "react";
import { Code, Laptop, User, Brain, Globe, Heart } from "lucide-react";
import { SectionBackground } from "@/components/section-background";
import { useScrollReveal, useMouseParallax } from "@/hooks/use-scroll-reveal";

const profileImages = ["/assets/me2.png", "/assets/me22.jpeg"];

export function AboutSection() {
  const [imgIndex, setImgIndex] = useState(0);
  const [imgFade, setImgFade] = useState(true);
  const leftRef = useScrollReveal<HTMLDivElement>();
  const rightRef = useScrollReveal<HTMLDivElement>();
  const imgParallaxRef = useMouseParallax<HTMLDivElement>(0.03);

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

  const stats = [
    { value: "5+", label: "Years Experience", color: "text-ember" },
    { value: "20+", label: "Projects Done", color: "text-clay" },
    { value: "99%", label: "ALX Distinction", color: "text-honey" },
  ];

  return (
    <section id="about" className="relative py-28 overflow-hidden">
      <SectionBackground variant="about" />

      <div className="section-container">
        <div className="text-center mb-16 reveal" ref={leftRef as React.RefObject<HTMLDivElement>}>
          <p className="font-handwritten text-ember text-lg mb-2">Get to Know Me</p>
          <h2 className="section-title">
            About <span className="text-gradient-warm">Me</span>
          </h2>
          <div className="accent-line bg-gradient-ember mx-auto mt-4" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="reveal-left" ref={leftRef as React.RefObject<HTMLDivElement>}>
            <div className="card-warm hover-lift relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-ember/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

              <div className="relative z-10 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-ember flex items-center justify-center">
                    <User className="w-5 h-5 text-ink" />
                  </div>
                  <h3 className="font-display text-2xl font-bold">
                    Boniface <span className="text-ember">Chikwado</span> Onoyima
                  </h3>
                </div>

                <p className="text-stone leading-relaxed text-lg">
                  An ICT/Audio-Visual Technology Specialist and multi-talented software engineer with expertise in managing virtual conferencing systems, AV equipment setup, and building robust backend systems, intuitive frontends, and cross-platform applications. From PHP and Laravel to TypeScript and React, bridging modern and classic technologies to deliver scalable, maintainable solutions.
                </p>

                <p className="text-stone leading-relaxed">
                  My work spans full-stack web development, academic portals, content management systems,
                  hotel management software, conference support, and data visualization tools. I believe in clean code,
                  clear communication, and creating experiences that feel effortless.
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  {["PHP & Laravel", "TypeScript & React", "Python", "Java", "C#", "Zoom/MS Teams", "AV Equipment", "Blade", "Tailwind"].map((skill) => (
                    <span key={skill} className="tag-ember">
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-3 gap-4 pt-4">
                  {stats.map((stat) => (
                    <div key={stat.label} className="text-center p-4 rounded-xl bg-ink/50 border border-shadow">
                      <div className={`text-3xl font-bold font-display ${stat.color}`}>{stat.value}</div>
                      <div className="text-xs text-stone mt-1">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="reveal-right flex justify-center" ref={rightRef as React.RefObject<HTMLDivElement>}>
            <div ref={imgParallaxRef as React.RefObject<HTMLDivElement>} className="relative will-change-transform">
              <div className="relative w-[340px] h-[420px] sm:w-[380px] sm:h-[470px] lg:w-[420px] lg:h-[520px]">
                <div className="absolute -inset-4 rounded-3xl bg-gradient-ember/10 animate-float-slow" />
                <div className="absolute -inset-2 rounded-3xl bg-gradient-ember/20 animate-float" style={{ animationDelay: "0.5s" }} />
                <div className="relative w-full h-full rounded-2xl bg-midnight overflow-hidden border-2 border-ember/20
                  shadow-2xl shadow-ember/10">
                  <img
                    src={profileImages[imgIndex]}
                    alt="Boniface Onoyima"
                    className={`w-full h-full object-cover hover:scale-110 transition-all duration-1000 ${
                      imgFade ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight/30 via-transparent to-transparent" />
                </div>
              </div>

              <div className="absolute -top-6 -right-6 w-16 h-16 rounded-2xl bg-gradient-ember rotate-12
                flex items-center justify-center animate-float shadow-lg"
                style={{ animationDelay: "1s" }}>
                <Code className="w-7 h-7 text-ink" />
              </div>
              <div className="absolute -bottom-4 -left-4 w-14 h-14 rounded-2xl bg-gradient-sage -rotate-6
                flex items-center justify-center animate-float shadow-lg"
                style={{ animationDelay: "2s" }}>
                <Globe className="w-6 h-6 text-ink" />
              </div>
              <div className="absolute top-1/2 -right-8 w-12 h-12 rounded-full bg-gradient-clay
                flex items-center justify-center animate-float shadow-lg"
                style={{ animationDelay: "1.5s" }}>
                <Brain className="w-6 h-6 text-ink" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
