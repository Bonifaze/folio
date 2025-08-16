import { ChevronDown, Briefcase, Eye, Download } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

export function HeroSection() {
  const ref = useScrollAnimation();

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated Background Shapes */}
      <div className="absolute inset-0">
        <div className="floating-element absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full opacity-20 blur-xl"></div>
        <div className="floating-element absolute top-40 right-20 w-24 h-24 bg-gradient-to-r from-blue-500 to-green-500 rounded-full opacity-20 blur-xl" style={{ animationDelay: '2s' }}></div>
        <div className="floating-element absolute bottom-32 left-1/4 w-40 h-40 bg-gradient-to-r from-green-500 to-purple-500 rounded-full opacity-20 blur-xl" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10 relative" ref={ref}>
        <div className="animate-fadeInUp">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6">
            <span className="block gradient-text">Boniface Chikwado</span>
            <span className="block gradient-text">Onoyima</span>
          </h1>

          <div className="text-xl sm:text-2xl lg:text-3xl mb-8 h-16 flex items-center justify-center">
            <span className="typing-text font-mono text-purple-400">
              Creative Software Developer & Backend Engineer
            </span>
          </div>

          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 mb-12 max-w-3xl mx-auto animate-fadeInUp" style={{ animationDelay: '0.5s' }}>
            Crafting exceptional digital experiences with cutting-edge technology and innovative solutions.
            Transforming ideas into powerful, scalable applications.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fadeInUp" style={{ animationDelay: '1s' }}>
            <button 
              onClick={() => scrollToSection('#contact')}
              className="magnetic-hover px-8 py-4 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full text-white font-semibold hover:shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 hover:scale-105"
            >
              <Briefcase className="w-5 h-5 mr-2 inline" />
              Hire Me
            </button>
            <button 
              onClick={() => scrollToSection('#projects')}
              className="magnetic-hover px-8 py-4 glass rounded-full font-semibold hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
              <Eye className="w-5 h-5 mr-2 inline" />
              View Projects
            </button>
            <button 
              onClick={() => scrollToSection('#resume')}
              className="magnetic-hover px-8 py-4 border-2 border-purple-500 rounded-full font-semibold hover:bg-purple-500 hover:text-white transition-all duration-300 hover:scale-105"
            >
              <Download className="w-5 h-5 mr-2 inline" />
              Download Resume
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-purple-400" />
      </div>
    </section>
  );
}
