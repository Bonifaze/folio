import { Code, Layers, Wrench, Brain } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

interface SkillBarProps {
  skill: string;
  percentage: number;
  color: string;
}

function SkillBar({ skill, percentage, color }: SkillBarProps) {
  return (
    <div>
      <div className="flex justify-between mb-2">
        <span className="text-sm font-medium">{skill}</span>
        <span className={`text-sm ${color}`}>{percentage}%</span>
      </div>
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 skill-bar">
        <div
          className={`h-2 rounded-full bg-gradient-to-r ${color === 'text-purple-400' ? 'from-purple-500 to-blue-500' :
            color === 'text-blue-400' ? 'from-blue-500 to-green-500' :
              color === 'text-green-400' ? 'from-green-500 to-purple-500' :
                'from-purple-500 to-blue-500'
            }`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
}

interface SkillCategoryProps {
  icon: React.ReactNode;
  title: string;
  skills: Array<{ name: string; percentage: number; color: string }>;
  gradient: string;
}

function SkillCategory({ icon, title, skills, gradient }: SkillCategoryProps) {
  const ref = useScrollAnimation();

  return (
    <div className="glass rounded-xl p-6 card-tilt magnetic-hover" ref={ref}>
      <div className="text-center mb-6">
        <div className={`w-16 h-16 ${gradient} rounded-full flex items-center justify-center mx-auto mb-4`}>
          {icon}
        </div>
        <h3 className="text-xl font-bold">{title}</h3>
      </div>
      <div className="space-y-4">
        {skills.map((skill) => (
          <SkillBar
            key={skill.name}
            skill={skill.name}
            percentage={skill.percentage}
            color={skill.color}
          />
        ))}
      </div>
    </div>
  );
}

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold gradient-text mb-4">Technical Skills</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded"></div>
          <p className="text-xl text-gray-600 dark:text-gray-300 mt-6">
            Expertise across multiple technologies and frameworks
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <SkillCategory
            icon={<Code className="w-8 h-8 text-white" />}
            title="Languages"
            gradient="bg-gradient-to-br from-purple-500 to-blue-500"
            skills={[
              { name: "Python", percentage: 95, color: "text-purple-400" },
              { name: "JavaScript", percentage: 90, color: "text-purple-400" },
              { name: "C", percentage: 85, color: "text-purple-400" },
              { name: "SQL", percentage: 88, color: "text-purple-400" },
            ]}
          />

          <SkillCategory
            icon={<Layers className="w-8 h-8 text-white" />}
            title="Frameworks"
            gradient="bg-gradient-to-br from-blue-500 to-green-500"
            skills={[
              { name: "Django", percentage: 92, color: "text-blue-400" },
              { name: "Flask", percentage: 87, color: "text-blue-400" },
              { name: "React", percentage: 85, color: "text-blue-400" },
              { name: "FastAPI", percentage: 83, color: "text-blue-400" },
            ]}
          />

          <SkillCategory
            icon={<Wrench className="w-8 h-8 text-white" />}
            title="Tools"
            gradient="bg-gradient-to-br from-green-500 to-purple-500"
            skills={[
              { name: "Git", percentage: 95, color: "text-green-400" },
              { name: "Docker", percentage: 80, color: "text-green-400" },
              { name: "AWS", percentage: 75, color: "text-green-400" },
              { name: "Linux", percentage: 90, color: "text-green-400" },
            ]}
          />

          <SkillCategory
            icon={<Brain className="w-8 h-8 text-white" />}
            title="Concepts"
            gradient="bg-gradient-to-br from-purple-500 to-green-500"
            skills={[
              { name: "Algorithms", percentage: 90, color: "text-purple-400" },
              { name: "Machine Learning", percentage: 78, color: "text-purple-400" },
              { name: "Cryptography", percentage: 82, color: "text-purple-400" },
              { name: "Networking", percentage: 85, color: "text-purple-400" },
            ]}
          />
        </div>
      </div>
    </section>
  );
}
