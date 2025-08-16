import { Download } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

export function ResumeSection() {
  const ref = useScrollAnimation();

  const handleDownload = () => {
    // In a real application, this would trigger a download of the actual resume PDF
    // For now, we'll show a notification
    const link = document.createElement('a');
    link.href = '#'; // Replace with actual resume URL
    link.download = 'Boniface_Chikwado_Onoyima_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="resume" className="py-20">
      <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        <div className="glass rounded-2xl p-12" ref={ref}>
          <h2 className="text-3xl sm:text-4xl font-bold gradient-text mb-6">Download My Resume</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Get a comprehensive overview of my experience, skills, and achievements
          </p>
          <button 
            onClick={handleDownload}
            className="magnetic-hover px-12 py-6 bg-gradient-to-r from-purple-500 via-blue-500 to-green-500 rounded-full text-white font-bold text-lg hover:shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 hover:scale-105 relative group"
            title="Click to download my CV"
          >
            <Download className="w-6 h-6 mr-3 inline" />
            Download Resume
            <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-black text-white px-3 py-1 rounded text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              Click to download my CV
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
