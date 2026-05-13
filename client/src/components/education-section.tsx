import { GraduationCap, Award, Shield, Network, BookOpen } from "lucide-react";
import { SectionBackground } from "@/components/section-background";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const certifications = [
  {
    title: "ALX Backend Software Engineering",
    issuer: "ALX Africa",
    description: "Intensive program covering advanced backend development, system design, and software architecture patterns. Achieved 99.1% Distinction.",
    year: "2023",
    icon: <Award className="w-5 h-5" />,
    gradient: "bg-gradient-ember",
    color: "text-ember",
    badge: "99.1% Distinction",
  },
  {
    title: "Machine Learning Specialization",
    issuer: "Coursera / Stanford University",
    description: "Comprehensive coverage of ML algorithms, neural networks, and practical implementation using Python and TensorFlow.",
    year: "2023",
    icon: <Network className="w-5 h-5" />,
    gradient: "bg-gradient-clay",
    color: "text-clay",
  },
  {
    title: "Cryptography & Network Security",
    issuer: "University Certification",
    description: "Advanced study in cryptographic protocols, security algorithms, and network security implementations.",
    year: "2022",
    icon: <Shield className="w-5 h-5" />,
    gradient: "bg-gradient-sage",
    color: "text-sage",
  },
];

function CertificationCard({
  cert,
  index,
}: {
  cert: typeof certifications[0];
  index: number;
}) {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className="reveal card-warm hover-lift group"
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      <div className="flex items-start gap-4">
        <div className={`w-14 h-14 rounded-2xl ${cert.gradient} flex items-center justify-center shrink-0
          transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6`}>
          {cert.icon}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-display text-lg font-bold mb-1 group-hover:text-ember transition-colors duration-500">
            {cert.title}
          </h4>
          <h5 className={`${cert.color} font-medium text-sm mb-2`}>{cert.issuer}</h5>
          <p className="text-stone text-sm leading-relaxed mb-3">{cert.description}</p>
          <div className="flex items-center justify-between">
            <span className="text-xs text-stone/50 font-mono">{cert.year}</span>
            {"badge" in cert && cert.badge && (
              <span className={`px-3 py-1 ${cert.gradient} rounded-full text-xs font-bold text-ink`}>
                {cert.badge}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function EducationSection() {
  const titleRef = useScrollReveal<HTMLDivElement>();
  const edu1Ref = useScrollReveal<HTMLDivElement>();
  const edu2Ref = useScrollReveal<HTMLDivElement>();
  const edu3Ref = useScrollReveal<HTMLDivElement>();

  const educationCards = [
    {
      degree: "B.Sc. Computer Science & Information Technology",
      school: "Veritas University, Abuja",
      period: "2016 - 2020",
      badge: "B.Sc. Degree",
      icon: <GraduationCap className="w-7 h-7" />,
      description: "Comprehensive study in computer science fundamentals, software engineering, and advanced computing concepts with a focus on practical application.",
    },
    {
      degree: "M.Sc. Information Technology (In View)",
      school: "Miva Open University",
      period: "2026 - Present",
      badge: "Enrolled",
      icon: <GraduationCap className="w-7 h-7" />,
      description: "Advanced studies in artificial intelligence, machine learning, cybersecurity, ethical hacking, and secure software systems with emphasis on real-world problem solving and emerging technologies.",
    },
    {
      degree: "Software Engineering - Backend Development",
      school: "ALX Africa",
      period: "2023 - 2024",
      badge: "99.1% Distinction",
      icon: <Award className="w-7 h-7" />,
      description: "Intensive program covering advanced backend development, system design, and software architecture patterns. Achieved 99.1% Distinction.",
    },
  ];

  return (
    <section id="education" className="relative py-16 sm:py-20 lg:py-28 overflow-hidden">
      <SectionBackground variant="education" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/90 to-ink pointer-events-none" />

      <div className="section-container relative z-10">
        <div className="text-center mb-12 sm:mb-16 lg:mb-20 reveal" ref={titleRef as React.RefObject<HTMLDivElement>}>
          <p className="font-handwritten text-sage text-lg mb-2">Learning Path</p>
          <h2 className="section-title">
            Education & <span className="text-gradient-warm">Certifications</span>
          </h2>
          <div className="accent-line bg-gradient-sage mx-auto mt-4" />
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          <div>
            <h3 className="font-display text-2xl font-bold mb-6 lg:mb-8 text-center lg:text-left">
              <span className="text-gradient-warm">Education</span>
            </h3>
            <div className="space-y-6">
              {educationCards.map((card, i) => {
                const refs = [edu1Ref, edu2Ref, edu3Ref];
                return (
                  <div key={i} className="reveal" ref={refs[i] as React.RefObject<HTMLDivElement>}>
                    <div className="card-warm hover-lift group">
                      <div className="flex items-start gap-4">
                        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-warm flex items-center justify-center shrink-0
                          transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
                          {card.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-display text-lg sm:text-xl font-bold mb-1">{card.degree}</h4>
                          <h5 className="text-ember font-medium text-sm sm:text-base mb-3">{card.school}</h5>
                          <p className="text-stone text-sm leading-relaxed mb-4">{card.description}</p>
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                            <span className="text-xs text-stone/50 font-mono">{card.period}</span>
                            <span className="px-4 py-1.5 bg-gradient-sage rounded-full text-xs font-bold text-ink self-start sm:self-auto">
                              {card.badge}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="font-display text-2xl font-bold mb-6 lg:mb-8 text-center lg:text-left">
              <span className="text-gradient-warm">Certifications</span>
            </h3>
            <div className="space-y-6">
              {certifications.map((cert, i) => (
                <CertificationCard key={i} cert={cert} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
