import { useMemo } from "react";

interface SectionBackgroundProps {
  variant: "hero" | "about" | "skills" | "projects" | "experience" | "education" | "testimonials" | "contact";
}

export function SectionBackground({ variant }: SectionBackgroundProps) {
  const bg = useMemo(() => {
    switch (variant) {
      case "hero":
        return (
          <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
            <img
              src="/assets/Create_a_highend_cinematic_promotional_vide.gif"
              alt=""
              className="absolute inset-0 w-full h-full object-cover opacity-[0.06]"
            />
            <svg className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] opacity-[0.03]" viewBox="0 0 800 800">
              <text x="400" y="400" textAnchor="middle" dominantBaseline="central"
                fontFamily="Playfair Display, serif" fontSize="200" fontWeight="700" fill="#d4a373">
                BCO
              </text>
            </svg>
            <svg className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] opacity-[0.02]" viewBox="0 0 600 600">
              <text x="300" y="300" textAnchor="middle" dominantBaseline="central"
                fontFamily="Playfair Display, serif" fontSize="120" fontWeight="400" fill="#f2cc8f">
                BONIFACE
              </text>
            </svg>
            <div className="absolute top-1/4 right-1/3 w-72 h-72 rounded-full bg-ember/5 blur-3xl animate-pulse-glow" />
            <div className="absolute bottom-1/3 left-1/4 w-96 h-96 rounded-full bg-clay/5 blur-3xl animate-float-slow" />
          </div>
        );
      case "about":
        return (
          <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
            <img
              src="/assets/WhatsApp_Image_2023-01-09_at_19.41.51.jpeg_202605131055.jpeg"
              alt=""
              className="absolute inset-0 w-full h-full object-cover opacity-[0.03]"
            />
            <svg className="absolute top-10 right-10 w-64 h-64 opacity-[0.04]" viewBox="0 0 200 200">
              <circle cx="100" cy="100" r="80" fill="none" stroke="#e07a5f" strokeWidth="1" />
              <circle cx="100" cy="100" r="60" fill="none" stroke="#d4a373" strokeWidth="0.5" />
              <circle cx="100" cy="100" r="40" fill="none" stroke="#f2cc8f" strokeWidth="0.5" />
            </svg>
            <svg className="absolute bottom-10 left-10 w-48 h-48 opacity-[0.03]" viewBox="0 0 200 100">
              <text x="10" y="60" fontFamily="Architects Daughter, cursive" fontSize="24" fill="#d4a373">Boniface</text>
              <text x="30" y="85" fontFamily="Architects Daughter, cursive" fontSize="18" fill="#e07a5f">Chikwado</text>
              <text x="50" y="105" fontFamily="Architects Daughter, cursive" fontSize="14" fill="#f2cc8f">Onoyima</text>
            </svg>
            <div className="absolute top-1/3 -left-20 w-60 h-60 rounded-full bg-clay/5 blur-3xl animate-float" />
            <div className="absolute bottom-1/3 -right-20 w-40 h-40 rounded-full bg-ember/5 blur-3xl animate-float-slow" />
          </div>
        );
      case "skills":
        return (
          <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
            <img
              src="/assets/Create_video_with_the_images_of_references_ab.gif"
              alt=""
              className="absolute inset-0 w-full h-full object-cover opacity-[0.05]"
            />
            <div className="absolute inset-0 opacity-[0.02]">
              <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="skills-pattern" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
                    <text x="60" y="60" textAnchor="middle" dominantBaseline="central"
                      fontFamily="Playfair Display, serif" fontSize="16" fill="#81b29a" opacity="0.3">B</text>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#skills-pattern)" />
              </svg>
            </div>
            <svg className="absolute top-1/4 right-10 w-80 h-80 opacity-[0.04]" viewBox="0 0 300 300">
              <polygon points="150,20 280,110 230,260 70,260 20,110" fill="none" stroke="#81b29a" strokeWidth="1" />
              <polygon points="150,60 240,120 210,220 90,220 60,120" fill="none" stroke="#5a7a6a" strokeWidth="0.5" />
            </svg>
            <div className="absolute top-1/2 right-1/4 w-48 h-48 rounded-full bg-sage/5 blur-3xl animate-float" />
          </div>
        );
      case "projects":
        return (
          <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
            <img
              src="/assets/Premium_luxury_watch_commercial_animation_c.gif"
              alt=""
              className="absolute inset-0 w-full h-full object-cover opacity-[0.04]"
            />
            <svg className="absolute top-20 left-10 w-96 h-96 opacity-[0.03]" viewBox="0 0 400 400">
              <text x="10" y="200" fontFamily="Playfair Display, serif" fontSize="36" fill="#f2cc8f"
                transform="rotate(-90, 10, 200)" opacity="0.4">ONOYIMA</text>
            </svg>
            <svg className="absolute bottom-20 right-10 w-80 h-80 opacity-[0.03]" viewBox="0 0 300 300">
              <rect x="20" y="20" width="260" height="260" rx="10" fill="none" stroke="#f2cc8f" strokeWidth="1" />
              <rect x="50" y="50" width="200" height="200" rx="5" fill="none" stroke="#d4a373" strokeWidth="0.5" />
              <line x1="150" y1="50" x2="150" y2="250" stroke="#f2cc8f" strokeWidth="0.5" opacity="0.3" />
              <line x1="50" y1="150" x2="250" y2="150" stroke="#f2cc8f" strokeWidth="0.5" opacity="0.3" />
            </svg>
            <div className="absolute bottom-1/4 left-1/4 w-56 h-56 rounded-full bg-honey/5 blur-3xl animate-float-slow" />
          </div>
        );
      case "experience":
        return (
          <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
            <img
              src="/assets/separate_these_images_individually_2K_202605131042.jpeg"
              alt=""
              className="absolute inset-0 w-full h-full object-cover opacity-[0.03]"
            />
            <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] opacity-[0.03]" viewBox="0 0 500 500">
              <line x1="250" y1="20" x2="250" y2="480" stroke="#d4a373" strokeWidth="1" opacity="0.5" />
              <circle cx="250" cy="80" r="6" fill="#d4a373" />
              <circle cx="250" cy="180" r="6" fill="#e07a5f" />
              <circle cx="250" cy="280" r="6" fill="#f2cc8f" />
              <circle cx="250" cy="380" r="6" fill="#d4a373" />
              <path d="M150,80 Q200,60 250,80 Q300,100 350,80" fill="none" stroke="#d4a373" strokeWidth="0.5" opacity="0.3" />
              <path d="M150,180 Q200,160 250,180 Q300,200 350,180" fill="none" stroke="#e07a5f" strokeWidth="0.5" opacity="0.3" />
              <path d="M150,280 Q200,260 250,280 Q300,300 350,280" fill="none" stroke="#f2cc8f" strokeWidth="0.5" opacity="0.3" />
              <path d="M150,380 Q200,360 250,380 Q300,400 350,380" fill="none" stroke="#d4a373" strokeWidth="0.5" opacity="0.3" />
            </svg>
            <div className="absolute top-1/3 right-10 w-32 h-32 rounded-full bg-ember/5 blur-3xl animate-float" />
            <div className="absolute bottom-1/3 left-10 w-40 h-40 rounded-full bg-honey/5 blur-3xl animate-float-slow" />
          </div>
        );
      case "education":
        return (
          <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
            <img
              src="/assets/WhatsApp_Image_2022-10-19_at_20.51.05_202605131042.jpeg"
              alt=""
              className="absolute inset-0 w-full h-full object-cover opacity-[0.03]"
            />
            <svg className="absolute top-10 right-10 w-96 h-96 opacity-[0.03]" viewBox="0 0 300 300">
              <path d="M150,30 L280,110 L150,190 L20,110 Z" fill="none" stroke="#81b29a" strokeWidth="1" />
              <line x1="150" y1="190" x2="150" y2="260" stroke="#81b29a" strokeWidth="1" />
              <line x1="100" y1="230" x2="200" y2="230" stroke="#81b29a" strokeWidth="1" />
              <circle cx="150" cy="110" r="20" fill="none" stroke="#5a7a6a" strokeWidth="0.5" />
              <text x="150" y="115" textAnchor="middle" fontFamily="Playfair Display, serif" fontSize="14" fill="#81b29a">B</text>
            </svg>
            <svg className="absolute bottom-10 left-10 w-64 h-64 opacity-[0.02]" viewBox="0 0 200 200">
              <text x="100" y="100" textAnchor="middle" dominantBaseline="central"
                fontFamily="Playfair Display, serif" fontSize="40" fill="#81b29a" opacity="0.4">CS</text>
            </svg>
            <div className="absolute top-1/3 left-1/3 w-36 h-36 rounded-full bg-sage/5 blur-3xl animate-float-slow" />
          </div>
        );
      case "testimonials":
        return (
          <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
            <svg className="absolute top-1/4 left-10 w-48 h-48 opacity-[0.04]" viewBox="0 0 100 100">
              <text x="10" y="80" fontFamily="Playfair Display, serif" fontSize="100" fill="#e07a5f">"</text>
            </svg>
            <svg className="absolute bottom-1/4 right-10 w-48 h-48 opacity-[0.04]" viewBox="0 0 100 100">
              <text x="10" y="80" fontFamily="Playfair Display, serif" fontSize="100" fill="#e07a5f" transform="rotate(180, 50, 50)">"</text>
            </svg>
            <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 opacity-[0.02]" viewBox="0 0 300 300">
              <path d="M150,30 C200,30 270,80 270,150 C270,220 200,270 150,270 C100,270 30,220 30,150 C30,80 100,30 150,30Z" fill="none" stroke="#e07a5f" strokeWidth="0.5" />
              <path d="M150,60 C185,60 240,100 240,150 C240,200 185,240 150,240 C115,240 60,200 60,150 C60,100 115,60 150,60Z" fill="none" stroke="#c98a8a" strokeWidth="0.3" />
            </svg>
            <div className="absolute top-1/3 right-1/4 w-40 h-40 rounded-full bg-clay/5 blur-3xl animate-float" />
          </div>
        );
      case "contact":
        return (
          <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
            <svg className="absolute top-10 left-10 w-80 h-80 opacity-[0.03]" viewBox="0 0 300 300">
              <circle cx="100" cy="100" r="30" fill="none" stroke="#81b29a" strokeWidth="1" />
              <circle cx="200" cy="100" r="30" fill="none" stroke="#81b29a" strokeWidth="1" />
              <circle cx="150" cy="200" r="30" fill="none" stroke="#81b29a" strokeWidth="1" />
              <line x1="125" y1="115" x2="175" y2="185" stroke="#81b29a" strokeWidth="0.5" opacity="0.3" />
              <line x1="175" y1="115" x2="175" y2="185" stroke="#81b29a" strokeWidth="0.5" opacity="0.3" />
              <line x1="125" y1="115" x2="125" y2="185" stroke="#81b29a" strokeWidth="0.5" opacity="0.3" />
            </svg>
            <svg className="absolute bottom-20 right-20 w-64 h-64 opacity-[0.02]" viewBox="0 0 200 200">
              <text x="100" y="100" textAnchor="middle" dominantBaseline="central"
                fontFamily="Architects Daughter, cursive" fontSize="20" fill="#81b29a">hello@boniface</text>
            </svg>
            <div className="absolute bottom-1/3 right-1/3 w-44 h-44 rounded-full bg-sage/5 blur-3xl animate-float-slow" />
            <div className="absolute top-1/3 left-1/4 w-28 h-28 rounded-full bg-ember/5 blur-3xl animate-float" />
          </div>
        );
    }
  }, [variant]);

  return bg;
}
