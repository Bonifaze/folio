import { useState } from "react";
import { Github, ExternalLink, Calendar, Search } from "lucide-react";
import { SectionBackground } from "@/components/section-background";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const projects = [
  {
    title: "Veritas CMS",
    description: "University content management system built with Laravel and Blade, featuring role-based access, content workflows, media management, and departmental page management.",
    tech: ["PHP", "Laravel", "Blade", "MySQL"],
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    year: "2024",
    live: "https://websitecms.veritas.edu.ng/",
    github: "https://github.com/bonifaze",
  },
  {
    title: "Exam Portal",
    description: "Comprehensive exam management system with question banks, automated grading, result processing, and student performance analytics for university-wide deployment.",
    tech: ["PHP", "Laravel", "Blade", "MySQL"],
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    year: "2024",
    live: "https://oer.veritas.edu.ng/",
    github: "https://github.com/bonifaze",
  },
  {
    title: "Exeat Management System",
    description: "Full-stack leave request and approval system with real-time status tracking for university students, integrated with institutional authentication.",
    tech: ["PHP", "Laravel", "Blade", "MySQL"],
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    year: "2024",
    live: "https://exeat.veritas.edu.ng/",
    github: "https://github.com/bonifaze",
  },
  {
    title: "Veritas CMS Pages",
    description: "React-based content management system for university departmental pages featuring modular components, markdown support, and easy content updates.",
    tech: ["TypeScript", "React", "SCSS"],
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    year: "2024",
    live: "https://veritas-cms-pages.vercel.app/",
    github: "https://github.com/bonifaze",
  },
  {
    title: "Transcript Processing System",
    description: "Full-stack application for academic transcript generation, verification, and secure distribution with digital authentication.",
    tech: ["PHP", "Laravel", "Blade", "MySQL"],
    image: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    year: "2024",
    live: "https://transcript.veritas.edu.ng/",
    github: "https://github.com/bonifaze",
  },
  {
    title: "Victory Oil & Energy Website",
    description: "Corporate website with CMS capabilities, service showcase, and client portal for a Pan-African oil and energy solutions company.",
    tech: ["PHP", "Laravel", "Blade", "MySQL"],
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    year: "2024",
    live: "https://victoryoe.com/",
    github: "https://github.com/bonifaze",
  },
  {
    title: "ICLA Website",
    description: "Institutional website for the Institute of Consecrated Life in Africa with content management, news, events, and information architecture.",
    tech: ["PHP", "Laravel", "Blade", "MySQL"],
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    year: "2024",
    live: "https://incla.edu.ng/",
    github: "https://github.com/bonifaze",
  },
  {
    title: "ICLA Portal (E-Campus)",
    description: "E-learning and campus portal for ICLA with course management, student enrollment, and academic resource delivery.",
    tech: ["PHP", "Laravel", "Blade", "MySQL"],
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c7f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    year: "2024",
    live: "https://portal.incla.edu.ng/",
    github: "https://github.com/bonifaze",
  },
  {
    title: "Check-IT Registry",
    description: "Registry management frontend with modern React architecture and seamless backend integration for institutional data handling and asset tracking.",
    tech: ["TypeScript", "React", "SCSS"],
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    year: "2024",
    live: "https://check-it-registry-front.vercel.app/",
    github: "https://github.com/bonifaze",
  },
  {
    title: "NPTFS",
    description: "A clean, semantic web project demonstrating modern HTML/CSS architecture with emphasis on accessibility, performance, and responsive design.",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    year: "2024",
    live: "https://nptfs.vercel.app/",
    github: "https://github.com/bonifaze",
  },
  {
    title: "Hostel Management System",
    description: "Comprehensive hotel and hostel management platform with reservation system, billing, room management, and occupancy tracking built with .NET.",
    tech: ["C#", "ASP.NET", "JavaScript", "SCSS"],
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    year: "2024",
    github: "https://github.com/bonifaze",
  },
  {
    title: "Veritas E-Campus Platform",
    description: "Comprehensive university e-campus platform powering academic workflows, course management, student portals, and institutional digital transformation.",
    tech: ["PHP", "Laravel", "Blade", "MySQL"],
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c7f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    year: "2024",
    live: "https://websitecms.veritas.edu.ng/",
    github: "https://github.com/bonifaze",
  },
  {
    title: "Wikidata Visualization",
    description: "Data visualization tool leveraging SPARQL queries on Wikidata to create interactive charts and insights from linked open data.",
    tech: ["JavaScript", "SPARQL", "HTML", "CSS"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    year: "2023",
    github: "https://github.com/bonifaze",
  },
  {
    title: "IJMCS Frontend",
    description: "Journal management frontend with dynamic content rendering, responsive design, and streamlined submission workflow for academic publishing.",
    tech: ["JavaScript", "HTML", "CSS"],
    image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    year: "2023",
    github: "https://github.com/bonifaze",
  },
  {
    title: "Intima Backend",
    description: "Robust backend service powering institutional applications with scalable API architecture, authentication, and data management.",
    tech: ["TypeScript", "Node.js", "PostgreSQL"],
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    year: "2024",
    github: "https://github.com/bonifaze",
  },
];

const allTags = Array.from(new Set(projects.flatMap((p) => p.tech)));

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const titleRef = useScrollReveal<HTMLDivElement>();

  const filtered = activeFilter
    ? projects.filter((p) => p.tech.includes(activeFilter))
    : projects;

  return (
    <section id="projects" className="relative py-28 overflow-hidden">
      <SectionBackground variant="projects" />

      <div className="section-container relative z-10">
        <div className="text-center mb-16 reveal" ref={titleRef as React.RefObject<HTMLDivElement>}>
          <p className="font-handwritten text-honey text-lg mb-2">My Work</p>
          <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold mb-4">
            Featured <span className="text-gradient-warm">Projects</span>
          </h2>
          <div className="accent-line mx-auto mt-4" />
          <p className="text-stone mt-6 max-w-2xl mx-auto text-lg">
            From university CMS and exam portals to corporate websites and e-learning platforms
            — spanning edtech, energy, hospitality, and enterprise solutions.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <button
            onClick={() => setActiveFilter(null)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-500 ${
              !activeFilter
                ? "bg-[var(--ember)] text-[#0f0a0a]"
                : "border border-border text-stone hover:border-ember/50"
            }`}
          >
            All Projects ({projects.length})
          </button>
          {allTags.slice(0, 10).map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveFilter(tag)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-500 ${
                activeFilter === tag
                  ? "bg-[var(--ember)] text-[#0f0a0a]"
                  : "border border-border text-stone hover:border-ember/50"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {filtered.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-stone py-12">No projects match this filter.</p>
        )}
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: typeof projects[0] & { live?: string }; index: number }) {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className="reveal card-warm overflow-hidden group hover-lift"
      style={{ transitionDelay: `${index * 0.08}s` }}
    >
      <div className="relative h-44 overflow-hidden rounded-xl mb-6">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute bottom-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-full bg-[var(--ember)]/90 flex items-center justify-center hover:bg-[var(--ember)] transition-colors"
          >
            <Github className="w-4 h-4 text-[#0f0a0a]" />
          </a>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-[var(--ember)]/90 flex items-center justify-center hover:bg-[var(--ember)] transition-colors"
            >
              <ExternalLink className="w-4 h-4 text-[#0f0a0a]" />
            </a>
          )}
        </div>
      </div>

      <h3 className="font-display text-xl font-bold mb-2 group-hover:text-[var(--ember)] transition-colors duration-500">
        {project.title}
      </h3>
      <p className="text-stone text-sm mb-4 leading-relaxed line-clamp-2">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        {project.tech.map((t) => (
          <span key={t} className="px-3 py-1 bg-[var(--ember)]/5 text-[var(--ember)] rounded-full text-xs font-mono border border-[var(--ember)]/20">
            {t}
          </span>
        ))}
      </div>

      <div className="flex items-center text-xs text-stone/60">
        <Calendar className="w-3 h-3 mr-1.5" />
        {project.year}
      </div>
    </div>
  );
}
