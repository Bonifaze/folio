import { User, Code, Laptop } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

export function AboutSection() {
  const leftRef = useScrollAnimation();
  const rightRef = useScrollAnimation();

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold gradient-text mb-4">About Me</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1" ref={leftRef}>
            <div className="glass rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6 text-purple-400">Hello! I'm Boniface</h3>
              <p className="text-lg mb-6 leading-relaxed">
                I'm a passionate software developer with a strong foundation in backend engineering and
                a keen eye for creating exceptional user experiences. With expertise spanning multiple
                programming languages and frameworks, I thrive on solving complex problems and building
                scalable solutions.
              </p>
              <p className="text-lg mb-6 leading-relaxed">
                My journey in software development began with a curiosity for how things work, which has
                evolved into a professional career focused on innovation, efficiency, and excellence.
                I believe in writing clean, maintainable code and staying current with the latest
                industry trends and best practices.
              </p>

              {/* Skills Tags */}
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="px-4 py-2 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-full text-sm font-medium border border-purple-500/30">Problem Solver</span>
                <span className="px-4 py-2 bg-gradient-to-r from-blue-500/20 to-green-500/20 rounded-full text-sm font-medium border border-blue-500/30">Team Player</span>
                <span className="px-4 py-2 bg-gradient-to-r from-green-500/20 to-purple-500/20 rounded-full text-sm font-medium border border-green-500/30">Innovation Focused</span>
                <span className="px-4 py-2 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-full text-sm font-medium border border-purple-500/30">Detail Oriented</span>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text">4+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text">20+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Projects Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text">99.1%</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">ALX Distinction</div>
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2"  ref={rightRef}>
            <div className="relative">
              {/* Professional portrait placeholder */}
              <div className="glass rounded-2xl p-8 text-center floating-element">
                <div className="w-64 h-57 mx-auto mb-6 rounded-full bg-gradient-to-br from-purple-500 via-blue-500 to-green-500 p-1">
                  <div className="w-full h-full rounded-full bg-white dark:bg-gray-900 flex items-center justify-center overflow-hidden">
                    <img
                      src="/assets/me2.png"
                      alt="Boniface Chikwado Onoyima"
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                </div>
                <h4 className="text-xl font-semibold mb-2">Boniface Chikwado Onoyima</h4>
                <p className="text-purple-400 font-mono">Software Developer</p>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center floating-element" style={{ animationDelay: '1s' }}>
                <Code className="w-6 h-6 text-white" />
              </div>
              <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-r from-blue-500 to-green-500 rounded-full flex items-center justify-center floating-element" style={{ animationDelay: '2s' }}>
                <Laptop className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
