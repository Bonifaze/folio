import { Github, ExternalLink, Calendar } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  year: string;
  githubUrl?: string;
  liveUrl?: string;
}

function ProjectCard({ title, description, image, technologies, year, githubUrl, liveUrl }: ProjectCardProps) {
  const ref = useScrollAnimation();

  return (
    <div className="glass rounded-xl overflow-hidden card-tilt magnetic-hover group" ref={ref}>
      <img
        src={image}
        alt={title}
        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
      />
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold">{title}</h3>
          <div className="flex space-x-2">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-purple-500/20 rounded-full hover:bg-purple-500/30 transition-colors"
              >
                <Github className="w-4 h-4 text-purple-400" />
              </a>
            )}
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-blue-500/20 rounded-full hover:bg-blue-500/30 transition-colors"
              >
                <ExternalLink className="w-4 h-4 text-blue-400" />
              </a>
            )}
          </div>
        </div>
        <p className="text-gray-600 dark:text-gray-300 mb-4">{description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 bg-purple-500/20 text-purple-400 rounded-full text-xs font-mono"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="text-sm text-gray-500 dark:text-gray-400">
          <Calendar className="w-4 h-4 mr-2 inline" />
          {year}
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const projects = [
    {
      title: "Veritas E-campus Platform",
      description: "Comprehensive e-learning management system for university students with course management, assignment tracking, and real-time collaboration features.",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=300",
      technologies: ["Django", "React", "PostgreSQL"],
      year: "2023",
      githubUrl: "https://github.com/bonifaze",
      liveUrl: "#"
    },
    {
      title: "Victory Oil & Energy Website",
      description: "Modern corporate website for energy company featuring service portfolios, project galleries, and client management system with responsive design.",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=300",
      technologies: ["WordPress", "PHP", "MySQL"],
      year: "2022",
      githubUrl: "https://github.com/onoyima",
      liveUrl: "#"
    },
    {
      title: "Wikidata Visualization Tool",
      description: "Interactive data visualization platform for Wikidata with dynamic charts, filtering capabilities, and real-time data processing from SPARQL endpoints.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=300",
      technologies: ["Python", "D3.js", "SPARQL"],
      year: "2023",
      githubUrl: "https://github.com/bonifaze",
      liveUrl: "#"
    },
    {
      title: "WDaudiolex Contribution",
      description: "Open-source contribution to audio lexicon project for linguistic research, featuring pronunciation recording tools and phonetic analysis capabilities.",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=300",
      technologies: ["JavaScript", "WebAudio API", "Node.js"],
      year: "2023",
      githubUrl: "https://github.com/onoyima",
      liveUrl: "#"
    },
    {
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce solution with payment integration, inventory management, and advanced search functionality built with modern web technologies.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=300",
      technologies: ["Django", "Vue.js", "Stripe"],
      year: "2023",
      githubUrl: "https://github.com/bonifaze",
      liveUrl: "#"
    },
    {
      title: "Task Management App",
      description: "Cross-platform productivity application with real-time synchronization, team collaboration features, and intelligent task prioritization algorithms.",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=300",
      technologies: ["React Native", "FastAPI", "MongoDB"],
      year: "2024",
      githubUrl: "https://github.com/onoyima",
      liveUrl: "#"
    }
  ];

  return (
    <section id="projects" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold gradient-text mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded"></div>
          <p className="text-xl text-gray-600 dark:text-gray-300 mt-6">
            A showcase of my technical expertise and creative solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="magnetic-hover px-8 py-4 glass rounded-full font-semibold hover:shadow-2xl transition-all duration-300 hover:scale-105">
            <Github className="w-5 h-5 mr-2 inline" />
            View All Projects on GitHub
          </button>
        </div>
      </div>
    </section>
  );
}
