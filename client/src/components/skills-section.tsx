import { Code, Database, Layout, Terminal, Globe, Cpu } from "lucide-react";
import { SectionBackground } from "@/components/section-background";
import { useScrollReveal, useCountUp } from "@/hooks/use-scroll-reveal";

const skillCategories = [
  {
    icon: <Terminal className="w-6 h-6" />,
    title: "Languages",
    gradient: "bg-gradient-ember",
    color: "text-ember",
    skills: [
      { name: "TypeScript / JavaScript", level: 95 },
      { name: "PHP", level: 92 },
      { name: "Python", level: 85 },
      { name: "C# / ASP.NET", level: 78 },
      { name: "Java", level: 72 },
    ],
  },
  {
    icon: <Layout className="w-6 h-6" />,
    title: "Frontend",
    gradient: "bg-gradient-clay",
    color: "text-clay",
    skills: [
      { name: "React / Next.js", level: 90 },
      { name: "HTML / CSS / SCSS", level: 95 },
      { name: "Blade / Tailwind", level: 92 },
      { name: "Vue.js", level: 70 },
    ],
  },
  {
    icon: <Database className="w-6 h-6" />,
    title: "Backend & DB",
    gradient: "bg-gradient-sage",
    color: "text-sage",
    skills: [
      { name: "Laravel / PHP Frameworks", level: 92 },
      { name: "Django / Flask", level: 85 },
      { name: "Node.js / Express", level: 82 },
      { name: "MySQL / PostgreSQL", level: 88 },
      { name: "REST / GraphQL APIs", level: 85 },
    ],
  },
  {
    icon: <Cpu className="w-6 h-6" />,
    title: "Concepts & Tools",
    gradient: "bg-gradient-honey",
    color: "text-honey",
    skills: [
      { name: "Git / GitHub / CI", level: 92 },
      { name: "Docker / DevOps", level: 78 },
      { name: "Linux / LAMP Stack", level: 88 },
      { name: "Machine Learning", level: 75 },
      { name: "System Architecture", level: 82 },
    ],
  },
];

function SkillBar({ name, level, index, gradient, color }: {
  name: string; level: number; index: number; gradient: string; color: string;
}) {
  const { count, ref } = useCountUp(level);
  const cardRef = useScrollReveal<HTMLDivElement>();

  return (
    <div ref={cardRef as React.RefObject<HTMLDivElement>} className="reveal" style={{ transitionDelay: `${index * 0.08}s` }}>
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm font-medium">{name}</span>
        <span className={`text-sm font-mono font-bold ${color}`} ref={ref}>{count}%</span>
      </div>
      <div className="w-full h-2 bg-muted/50 rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${gradient} transition-all duration-1000`}
          style={{ width: `${count}%`, transition: "width 1.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)" }} />
      </div>
    </div>
  );
}

export function SkillsSection() {
  const titleRef = useScrollReveal<HTMLDivElement>();

  return (
    <section id="skills" className="relative py-28 overflow-hidden">
      <SectionBackground variant="skills" />

      <div className="section-container relative z-10">
        <div className="text-center mb-20 reveal" ref={titleRef as React.RefObject<HTMLDivElement>}>
          <p className="font-handwritten text-sage text-lg mb-2">My Expertise</p>
          <h2 className="section-title font-display text-5xl sm:text-6xl lg:text-7xl font-bold mb-4">
            Technical <span className="text-gradient-warm">Skills</span>
          </h2>
          <div className="accent-line mx-auto mt-4" />
          <p className="text-stone mt-6 max-w-2xl mx-auto text-lg">
            A versatile technology stack spanning TypeScript, PHP, C#, Python, and everything in between.
            Full-stack architect comfortable from database to deployment.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {skillCategories.map((cat, i) => (
            <div key={cat.title} className="card-warm hover-lift group">
              <div className="flex items-center gap-4 mb-8">
                <div className={`w-14 h-14 rounded-2xl ${cat.gradient} flex items-center justify-center
                  transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6`}>
                  {cat.icon}
                </div>
                <h3 className={`font-display text-xl font-bold ${cat.color}`}>{cat.title}</h3>
              </div>
              <div className="space-y-4">
                {cat.skills.map((skill, j) => (
                  <SkillBar key={skill.name} {...skill} index={j} gradient={cat.gradient} color={cat.color} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
