import { useCallback, useRef } from "react";
import { Download, Printer, ChevronLeft } from "lucide-react";
import { Link } from "wouter";
import { resumeData } from "@/lib/resume-data";

export default function ResumePage() {
  const contentRef = useRef<HTMLDivElement>(null);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  return (
    <div className="min-h-screen bg-[#faf7f2]">
      <div className="max-w-5xl mx-auto px-4 py-6 print:hidden">
        <div className="flex items-center justify-between mb-6">
          <Link href="/" className="flex items-center gap-2 text-stone hover:text-ember transition-colors">
            <ChevronLeft className="w-5 h-5" />
            <span>Back to Portfolio</span>
          </Link>
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-6 py-3 bg-ember text-ink rounded-full font-semibold
              hover:shadow-xl hover:scale-105 transition-all duration-500"
          >
            <Download className="w-5 h-5" />
            <span>Download PDF</span>
          </button>
        </div>
      </div>

      <div ref={contentRef} className="max-w-4xl mx-auto bg-white shadow-2xl print:shadow-none" id="resume-content">
        <div className="p-8 sm:p-12 lg:p-16">
          {/* Header */}
          <div className="flex items-start justify-between mb-10 pb-8 border-b-2 border-ember/30">
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 font-display leading-tight">
                {resumeData.name}
              </h1>
              <p className="text-xl text-ember mt-2 font-medium">{resumeData.title}</p>
              <p className="text-gray-500 text-sm mt-3 max-w-2xl leading-relaxed">{resumeData.profile}</p>
            </div>
          </div>

          {/* Contact + Skills row */}
          <div className="grid md:grid-cols-3 gap-8 mb-10">
            <div className="md:col-span-1">
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Contact</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <p>{resumeData.contact.phone}</p>
                <p className="text-ember">{resumeData.contact.email}</p>
                {resumeData.contact.workEmail && <p className="text-gray-500">{resumeData.contact.workEmail}</p>}
                <p>{resumeData.contact.location}</p>
                <p className="text-gray-400">{resumeData.contact.linkedin}</p>
                <p className="text-gray-400">{resumeData.contact.github}</p>
                <p className="text-gray-400">{resumeData.contact.instagram}</p>
                <p>
                  <a href={`https://wa.me/2348168438930`} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-ember transition-colors">
                    WhatsApp: +234 816 843 8930
                  </a>
                </p>
              </div>

              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mt-8 mb-4">Core Competencies</h3>
              <div className="flex flex-wrap gap-1.5">
                {resumeData.coreCompetencies.map((c) => (
                  <span key={c} className="px-2.5 py-1 bg-amber-50 text-amber-800 rounded text-xs">{c}</span>
                ))}
              </div>

              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mt-8 mb-4">Skills</h3>
              <div className="space-y-3">
                {Object.entries(resumeData.skills).map(([cat, skills]) => (
                  <div key={cat}>
                    <h4 className="text-xs font-bold uppercase text-gray-500 mb-1">{cat}</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">{skills.join(" \u00B7 ")}</p>
                  </div>
                ))}
              </div>

              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mt-8 mb-4">Courses</h3>
              <div className="flex flex-wrap gap-1.5">
                {resumeData.courses.map((c) => (
                  <span key={c} className="px-2.5 py-1 bg-gray-100 text-gray-600 rounded text-xs">{c}</span>
                ))}
              </div>

              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mt-8 mb-4">Certifications</h3>
              <div className="space-y-3">
                {resumeData.certifications.map((cert, i) => (
                  <div key={i}>
                    <p className="text-sm font-medium text-gray-700">{cert.name}</p>
                    {"issuer" in cert && <p className="text-xs text-gray-400">{cert.issuer}</p>}
                    {"description" in cert && <p className="text-xs text-gray-500 mt-0.5">{cert.description}</p>}
                    <p className="text-xs text-ember">{cert.year}</p>
                  </div>
                ))}
              </div>

              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mt-8 mb-4">Additional Skills</h3>
              <ul className="space-y-1.5">
                {resumeData.additionalSkills.map((s, i) => (
                  <li key={i} className="text-sm text-gray-600 pl-4 relative before:content-['\2022'] before:absolute before:left-0 before:text-ember">
                    {s}
                  </li>
                ))}
              </ul>

              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mt-8 mb-4">Languages</h3>
              <div className="text-sm text-gray-600 space-y-1">
                {resumeData.languages.map((lang, i) => (
                  <div key={i} className="flex gap-3 text-xs">
                    <span className="font-medium text-gray-700 w-16">{lang.name}</span>
                    <span>Speaking: {lang.speaking}</span>
                    <span>Reading: {lang.reading}</span>
                    <span>Writing: {lang.writing}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-2">
              {/* Experience */}
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">Experience</h3>
              <div className="space-y-8">
                {resumeData.experience.map((exp, i) => (
                  <div key={i}>
                    <div className="flex items-start justify-between mb-1">
                      <div>
                        <h4 className="text-lg font-bold text-gray-800">{exp.role}</h4>
                        <p className="text-ember font-medium text-sm">{exp.company}</p>
                      </div>
                      <span className="text-xs text-gray-400 whitespace-nowrap ml-4 mt-1">{exp.period}</span>
                    </div>
                    <ul className="mt-2 space-y-1">
                      {exp.details.map((d, j) => (
                        <li key={j} className="text-sm text-gray-600 pl-4 relative before:content-['\2022'] before:absolute before:left-0 before:text-ember">
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Education */}
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mt-10 mb-6">Education</h3>
              <div className="space-y-5">
                {resumeData.education.map((edu, i) => (
                  <div key={i}>
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="text-base font-bold text-gray-800">{edu.degree}</h4>
                        <p className="text-sm text-ember">{edu.school}</p>
                      </div>
                      <span className="text-xs text-gray-400 whitespace-nowrap ml-4 mt-0.5">{edu.period}</span>
                    </div>
                    {edu.details.length > 0 && (
                      <p className="text-sm text-gray-500 mt-1">{edu.details[0]}</p>
                    )}
                  </div>
                ))}
              </div>

              {/* Projects */}
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mt-10 mb-4">Key Projects</h3>
              <div className="flex flex-wrap gap-2">
                {resumeData.projects.map((p) => (
                  typeof p === 'string' ? (
                    <span key={p} className="px-3 py-1.5 bg-gray-50 text-gray-700 rounded-lg text-sm border border-gray-200">{p}</span>
                  ) : (
                    <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer"
                      className="px-3 py-1.5 bg-gray-50 text-gray-700 rounded-lg text-sm border border-gray-200 hover:border-ember hover:text-ember transition-colors">
                      {p.name}
                    </a>
                  )
                ))}
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-gray-200 text-center text-xs text-gray-400">
            {resumeData.name} &mdash; {resumeData.contact.email} &mdash; {resumeData.contact.phone}
          </div>
        </div>
      </div>

      <style>{`
        @media print {
          body { background: white !important; margin: 0; padding: 0; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          .print\\:hidden { display: none !important; }
          .print\\:shadow-none { box-shadow: none !important; }
          #resume-content { max-width: 100% !important; }
          #resume-content .grid { page-break-inside: avoid; }
          #resume-content h3 { page-break-after: avoid; }
          #resume-content .space-y-8 > div { page-break-inside: avoid; }
          #resume-content ul { page-break-inside: avoid; }
          @page { margin: 0.4in; size: A4; }
          * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          .bg-amber-50 { background-color: #fffbeb !important; }
          .text-amber-800 { color: #92400e !important; }
          .text-ember { color: #b8834e !important; }
          .border-ember\\/30 { border-color: rgba(184, 131, 78, 0.3) !important; }
        }
      `}</style>
    </div>
  );
}
