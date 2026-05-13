import { SectionBackground } from "@/components/section-background";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "An exceptional software developer who consistently delivers high-quality solutions. His ability to bridge backend architecture with intuitive frontends is remarkable.",
    author: "Team Lead",
    role: "Veritas University ICT",
    color: "from-ember to-clay",
    border: "border-ember/20",
  },
  {
    quote: "Boniface is a true team player with an exceptional collaborative spirit. His networking prowess and leadership abilities propel team success and foster meaningful connections.",
    author: "Project Manager",
    role: "Wikimedia Nigeria",
    color: "from-clay to-sage",
    border: "border-clay/20",
  },
  {
    quote: "A rare combination of technical depth and creative thinking. He doesn't just write code, he crafts solutions that make a real difference in how people work and learn.",
    author: "Senior Developer",
    role: "Collaborator",
    color: "from-sage to-honey",
    border: "border-sage/20",
  },
  {
    quote: "Boniface consistently meets and surpasses project goals. His multilingual skill set from PHP to TypeScript and everything in between makes him incredibly versatile.",
    author: "Technical Director",
    role: "Freelance Partner",
    color: "from-honey to-ember",
    border: "border-honey/20",
  },
];

export function TestimonialsSection() {
  const titleRef = useScrollReveal<HTMLDivElement>();

  return (
    <section id="testimonials" className="relative py-28 overflow-hidden">
      <SectionBackground variant="testimonials" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/90 to-ink pointer-events-none" />

      <div className="section-container relative z-10">
        <div className="text-center mb-20 reveal" ref={titleRef as React.RefObject<HTMLDivElement>}>
          <p className="font-handwritten text-clay text-lg mb-2">Kind Words</p>
          <h2 className="section-title">
            Client & Team <span className="text-gradient-warm">Testimonials</span>
          </h2>
          <div className="accent-line bg-gradient-clay mx-auto mt-4" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((item, i) => (
            <TestimonialCard key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({
  item,
  index,
}: {
  item: typeof testimonials[0];
  index: number;
}) {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className="reveal card-warm hover-lift group relative overflow-hidden"
      style={{ transitionDelay: `${index * 0.15}s` }}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-700`} />

      <Quote className="w-10 h-10 text-ember/20 mb-6 transition-transform duration-500 group-hover:scale-110 group-hover:text-ember/40" />

      <p className="text-stone leading-relaxed text-lg mb-8 italic">
        "{item.quote}"
      </p>

      <div className="flex items-center gap-4 pt-4 border-t border-shadow">
        <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center
          transition-transform duration-500 group-hover:scale-110`}>
          <span className="font-display font-bold text-ink text-lg">
            {item.author.charAt(0)}
          </span>
        </div>
        <div>
          <h4 className="font-display font-bold text-base">{item.author}</h4>
          <p className="text-stone/60 text-sm">{item.role}</p>
        </div>
      </div>
    </div>
  );
}
