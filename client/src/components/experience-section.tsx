import { Building, Code, Globe, GraduationCap } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

interface ExperienceItemProps {
  title: string;
  company: string;
  description: string;
  period: string;
  icon: React.ReactNode;
  isLeft: boolean;
  gradient: string;
  color: string;
}

function ExperienceItem({ title, company, description, period, icon, isLeft, gradient, color }: ExperienceItemProps) {
  const ref = useScrollAnimation();

  return (
    <div className="flex items-center justify-center">
      <div className="w-full max-w-6xl relative">
        <div className="flex items-center">
          {/* Left Content */}
          {isLeft && (
            <div className="w-1/2 pr-8 text-right">
              <div
                className="glass rounded-xl p-6 card-tilt magnetic-hover"
                ref={ref as React.RefObject<HTMLDivElement>}
              >
                <h3 className="text-xl font-bold mb-2">{title}</h3>
                <h4 className={`font-semibold mb-3 ${color}`}>{company}</h4>
                <p className="text-gray-600 dark:text-gray-300 mb-4">{description}</p>
                <div className="text-sm text-gray-500 dark:text-gray-400">{period}</div>
              </div>
            </div>
          )}

          {/* Center Icon */}
          <div className={`relative z-10 flex items-center justify-center w-16 h-16 ${gradient} rounded-full border-4 border-white dark:border-gray-900 shadow-lg`}>
            {icon}
          </div>

          {/* Right Content */}
          {!isLeft && (
            <div className="w-1/2 pl-8">
              <div
                className="glass rounded-xl p-6 card-tilt magnetic-hover"
                ref={ref as React.RefObject<HTMLDivElement>}
              >
                <h3 className="text-xl font-bold mb-2">{title}</h3>
                <h4 className={`font-semibold mb-3 ${color}`}>{company}</h4>
                <p className="text-gray-600 dark:text-gray-300 mb-4">{description}</p>
                <div className="text-sm text-gray-500 dark:text-gray-400">{period}</div>
              </div>
            </div>
          )}

          {/* Empty Space */}
          <div className="w-1/2"></div>
        </div>
      </div>
    </div>
  );
}

export function ExperienceSection() {
  const experiences = [
    {
      title: "Software Developer",
      company: "Veritas University",
      description: "Developed and maintained university's digital infrastructure including e-learning platforms, student management systems, and administrative tools. Led modernization initiatives that improved system performance by 40%.",
      period: "2023 - Present",
      icon: <Building className="w-6 h-6 text-white" />,
      isLeft: true,
      gradient: "bg-gradient-to-br from-purple-500 to-blue-500",
      color: "text-purple-400"
    },
    {
      title: "Web Developer",
      company: "Victory Oil and Energy Solutions",
      description: "Designed and developed corporate website with advanced CMS capabilities, client portal integration, and SEO optimization. Achieved 300% increase in organic traffic and improved conversion rates.",
      period: "2022 - 2023",
      icon: <Code className="w-6 h-6 text-white" />,
      isLeft: false,
      gradient: "bg-gradient-to-br from-blue-500 to-green-500",
      color: "text-blue-400"
    },
    {
      title: "Executive Virtual Assistant",
      company: "Wikimedia Nigeria",
      description: "Provided technical and administrative support for open-source projects, managed community outreach programs, and contributed to documentation initiatives. Facilitated workshops reaching 500+ participants.",
      period: "2022 - 2023",
      icon: <Globe className="w-6 h-6 text-white" />,
      isLeft: true,
      gradient: "bg-gradient-to-br from-green-500 to-purple-500",
      color: "text-green-400"
    },
    {
      title: "IT Intern",
      company: "Catholic Diocese Education Commission",
      description: "Gained foundational experience in database management, system administration, and user support. Developed automated reporting tools that reduced manual work by 60% across multiple departments.",
      period: "2021 - 2022",
      icon: <GraduationCap className="w-6 h-6 text-white" />,
      isLeft: false,
      gradient: "bg-gradient-to-br from-purple-500 to-pink-500",
      color: "text-pink-400"
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gray-50 dark:bg-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold gradient-text mb-4">Experience</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded"></div>
          <p className="text-xl text-gray-600 dark:text-gray-300 mt-6">
            Professional journey and key accomplishments
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-purple-500 via-blue-500 to-green-500 rounded-full"></div>

          <div className="space-y-16">
            {experiences.map((experience, index) => (
              <ExperienceItem key={index} {...experience} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
