import { useEffect, useState } from "react";

interface Particle {
  id: number;
  x: string;
  delay: string;
  size: number;
  opacity: number;
}

export function FloatingParticles() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const initial = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: `${Math.random() * 100}%`,
      delay: `${i * 0.4}s`,
      size: 2 + Math.random() * 3,
      opacity: 0.2 + Math.random() * 0.3,
    }));
    setParticles(initial);

    const interval = setInterval(() => {
      const p: Particle = {
        id: Date.now(),
        x: `${Math.random() * 100}%`,
        delay: "0s",
        size: 2 + Math.random() * 3,
        opacity: 0.2 + Math.random() * 0.3,
      };
      setParticles((prev) => [...prev, p]);
      setTimeout(() => {
        setParticles((prev) => prev.filter((x) => x.id !== p.id));
      }, 10000);
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: p.x,
            bottom: "-10px",
            width: p.size,
            height: p.size,
            background: "rgba(212, 163, 115, 0.4)",
            animation: `particle-float ${6 + Math.random() * 4}s linear ${p.delay} infinite`,
            opacity: p.opacity,
          }}
        />
      ))}
      <style>{`
        @keyframes particle-float {
          0% { transform: translateY(0) translateX(0) scale(1); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 0.3; }
          100% { transform: translateY(-120vh) translateX(${Math.random() > 0.5 ? "" : "-"}50px) scale(0.5); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
