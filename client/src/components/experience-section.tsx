import { Building, Code as CodeIcon, Globe, GraduationCap } from "lucide-react";
import { SectionBackground } from "@/components/section-background";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const experiences = [
  {
    title: "Software Developer & System Administrator",
    company: "Veritas University, Abuja",
    period: "07/2022 - Present",
    description: "Manage and support virtual/hybrid conferences via Zoom and Teams. Configure AV equipment, provide real-time technical support, and maintain IT infrastructure. Develop and maintain digital platforms including e-learning and administrative systems.",
    icon: <Building className="w-5 h-5" />,
    gradient: "bg-gradient-ember",
    color: "text-ember",
  },
  {
    title: "Web Developer (Contract)",
    company: "Victory Oil & Energy Solutions",
    period: "04/2024 - Present",
    description: "Deliver technical support and digital platform maintenance for a Pan-African organization. Requirement-driven web development with modern frameworks, collaborating remotely across multicultural teams.",
    icon: <CodeIcon className="w-5 h-5" />,
    gradient: "bg-gradient-clay",
    color: "text-clay",
  },
  {
    title: "Software Developer (Contract)",
    company: "Institute of Consecrated Life in Africa (ICLA)",
    period: "04/2024 - Present",
    description: "Requirement-driven software design and development. Write clean efficient code, test and fix bugs. Version control collaboration, secure database implementation, and technical documentation.",
    icon: <Globe className="w-5 h-5" />,
    gradient: "bg-gradient-sage",
    color: "text-sage",
  },
  {
    title: "Executive Virtual Assistant & Virtual Event Facilitator",
    company: "Wikimedia Nigeria",
    period: "03/2021 - Present",
    description: "Facilitate virtual events and online meetings including participant coordination, technical setup, and real-time support. Manage presentation materials and multimedia content for senior leadership meetings.",
    icon: <GraduationCap className="w-5 h-5" />,
    gradient: "bg-gradient-honey",
    color: "text-honey",
  },
  {
    title: "IT Officer (Intern)",
    company: "Education Commission, Nsukka Catholic Diocese",
    period: "10/2012 - 07/2016",
    description: "Maintained IT systems and provided hardware/software support. Set up meeting rooms with IT and presentation equipment. Managed internal memo distribution, record keeping, and graphic material design.",
    icon: <CodeIcon className="w-5 h-5" />,
    gradient: "bg-gradient-ember",
    color: "text-ember",
  },
];

function ExperienceItem({
  exp,
  index,
}: {
  exp: typeof experiences[0];
  index: number;
}) {
  const ref = useScrollReveal<HTMLDivElement>();
  const isLeft = index % 2 === 0;

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className="reveal group"
      style={{ transitionDelay: `${index * 0.15}s` }}
    >
      <div className="flex items-center gap-6">
        {isLeft ? (
          <>
            <div className="flex-1 text-right">
              <div className="card-warm hover-lift inline-block text-left max-w-lg ml-auto">
                <span className={`text-xs font-mono ${exp.color} mb-2 block`}>{exp.period}</span>
                <h3 className="font-display text-xl font-bold mb-1">{exp.title}</h3>
                <h4 className={`${exp.color} font-medium mb-3`}>{exp.company}</h4>
                <p className="text-stone text-sm leading-relaxed">{exp.description}</p>
              </div>
            </div>
            <div className={`w-14 h-14 rounded-2xl ${exp.gradient} flex items-center justify-center shrink-0
              transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6 shadow-lg`}>
              {exp.icon}
            </div>
            <div className="flex-1" />
          </>
        ) : (
          <>
            <div className="flex-1" />
            <div className={`w-14 h-14 rounded-2xl ${exp.gradient} flex items-center justify-center shrink-0
              transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6 shadow-lg`}>
              {exp.icon}
            </div>
            <div className="flex-1">
              <div className="card-warm hover-lift max-w-lg">
                <span className={`text-xs font-mono ${exp.color} mb-2 block`}>{exp.period}</span>
                <h3 className="font-display text-xl font-bold mb-1">{exp.title}</h3>
                <h4 className={`${exp.color} font-medium mb-3`}>{exp.company}</h4>
                <p className="text-stone text-sm leading-relaxed">{exp.description}</p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export function ExperienceSection() {
  const titleRef = useScrollReveal<HTMLDivElement>();

  return (
    <section id="experience" className="relative py-28 overflow-hidden">
      <SectionBackground variant="experience" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/80 to-ink pointer-events-none" />

      <div className="section-container relative z-10">
        <div className="text-center mb-20 reveal" ref={titleRef as React.RefObject<HTMLDivElement>}>
          <p className="font-handwritten text-ember text-lg mb-2">My Journey</p>
          <h2 className="section-title">
            Professional <span className="text-gradient-warm">Experience</span>
          </h2>
          <div className="accent-line bg-gradient-ember mx-auto mt-4" />
        </div>

        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-ember via-clay to-sage -translate-x-1/2 hidden lg:block" />

          <div className="space-y-12 lg:space-y-16">
            {experiences.map((exp, i) => (
              <ExperienceItem key={i} exp={exp} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
