import { Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="py-12 bg-gray-900 dark:bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="text-3xl font-bold gradient-text mb-4">Boniface Chikwado Onoyima</div>
          <p className="text-gray-400 mb-6">Creative Software Developer & Backend Engineer</p>
          <div className="flex justify-center space-x-6 mb-8">
            <a
              href="https://github.com/bonifaze"
              target="_blank"
              rel="noopener noreferrer"
              className="magnetic-hover text-gray-400 hover:text-purple-400 transition-colors"
            >
              <Github className="w-8 h-8" />
            </a>
            <a
              href="https://github.com/onoyima"
              target="_blank"
              rel="noopener noreferrer"
              className="magnetic-hover text-gray-400 hover:text-blue-400 transition-colors"
            >
              <Github className="w-8 h-8" />
            </a>
            <a
              href="https://linkedin.com/in/onoyima-boniface"
              target="_blank"
              rel="noopener noreferrer"
              className="magnetic-hover text-gray-400 hover:text-green-400 transition-colors"
            >
              <Linkedin className="w-8 h-8" />
            </a>
            <a
              href="mailto:clintonfaze@gmail.com"
              className="magnetic-hover text-gray-400 hover:text-pink-400 transition-colors"
            >
              <Mail className="w-8 h-8" />
            </a>
          </div>
          <div className="border-t border-gray-700 pt-8">
            <p className="text-gray-500">
              © 2024 Boniface Chikwado Onoyima. All rights reserved.{" "}
              <span className="text-purple-400">Built with passion and modern web technologies.</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
