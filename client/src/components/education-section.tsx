import { GraduationCap, Award, Shield, Network } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

interface CertificationCardProps {
  title: string;
  issuer: string;
  description: string;
  year: string;
  icon: React.ReactNode;
  gradient: string;
  color: string;
}

function CertificationCard({ title, issuer, description, year, icon, gradient, color }: CertificationCardProps) {
  const ref = useScrollAnimation();

  return (
    <div className="glass rounded-xl p-6 card-tilt magnetic-hover" ref={ref}>
      <div className="flex items-start space-x-4">
        <div className={`w-12 h-12 ${gradient} rounded-full flex items-center justify-center flex-shrink-0`}>
          {icon}
        </div>
        <div className="flex-grow">
          <h4 className="text-lg font-bold mb-1">{title}</h4>
          <h5 className={`font-semibold mb-2 ${color}`}>{issuer}</h5>
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{description}</p>
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-500 dark:text-gray-400">{year}</span>
            {title.includes("99.1%") && (
              <span className="px-2 py-1 bg-purple-500/20 text-purple-400 rounded-full text-xs font-bold">
                99.1% Distinction
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function EducationSection() {
  const educationRef = useScrollAnimation();

  const certifications = [
    {
      title: "Backend Software Engineering",
      issuer: "ALX Africa",
      description: "Intensive program covering advanced backend development, system design, and software architecture patterns.",
      year: "2023",
      icon: <Award className="w-6 h-6 text-white" />,
      gradient: "bg-gradient-to-br from-blue-500 to-green-500",
      color: "text-blue-400"
    },
    {
      title: "Machine Learning Specialization",
      issuer: "Coursera - Stanford University",
      description: "Comprehensive coverage of ML algorithms, neural networks, and practical implementation using Python and TensorFlow.",
      year: "2023",
      icon: <Award className="w-6 h-6 text-white" />,
      gradient: "bg-gradient-to-br from-green-500 to-purple-500",
      color: "text-green-400"
    },
    {
      title: "Cryptography & Network Security",
      issuer: "University Certification",
      description: "Advanced study in cryptographic protocols, security algorithms, and network security implementations.",
      year: "2022",
      icon: <Shield className="w-6 h-6 text-white" />,
      gradient: "bg-gradient-to-br from-purple-500 to-pink-500",
      color: "text-pink-400"
    },
    {
      title: "Advanced Algorithms & Data Structures",
      issuer: "Technical Certification",
      description: "In-depth study of algorithm design, optimization techniques, and complex data structure implementations.",
      year: "2022",
      icon: <Network className="w-6 h-6 text-white" />,
      gradient: "bg-gradient-to-br from-blue-500 to-purple-500",
      color: "text-blue-400"
    }
  ];

  return (
    <section id="education" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold gradient-text mb-4">Education & Certifications</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded"></div>
          <p className="text-xl text-gray-600 dark:text-gray-300 mt-6">
            Academic achievements and professional development
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Education */}
          <div>
            <h3 className="text-2xl font-bold mb-8 text-center">Education</h3>
            <div className="space-y-8">
              <div className="glass rounded-xl p-6 card-tilt magnetic-hover" ref={educationRef}>
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-grow">
                    <h4 className="text-xl font-bold mb-2">Bachelor of Science in Computer Science</h4>
                    <h5 className="text-purple-400 font-semibold mb-3">Veritas University</h5>
                    <p className="text-gray-600 dark:text-gray-300 mb-3">
                      Comprehensive study in computer science fundamentals, software engineering
                      principles, and advanced computing concepts. Strong focus on practical
                      application and project-based learning.
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500 dark:text-gray-400">2019 - 2023</span>
                      <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold">
                        First Class
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="text-2xl font-bold mb-8 text-center">Certifications</h3>
            <div className="space-y-6">
              {certifications.map((cert, index) => (
                <CertificationCard key={index} {...cert} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
