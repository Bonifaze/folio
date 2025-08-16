import { useEffect, useState } from "react";

interface Particle {
  id: number;
  left: string;
  delay: string;
  duration: string;
}

export function FloatingParticles() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Create initial particles
    const initialParticles = Array.from({ length: 9 }, (_, i) => ({
      id: i,
      left: `${(i + 1) * 10}%`,
      delay: `${i * 0.5}s`,
      duration: `${8 + Math.random() * 4}s`,
    }));

    setParticles(initialParticles);

    // Create new particles periodically
    const interval = setInterval(() => {
      const newParticle: Particle = {
        id: Date.now(),
        left: `${Math.random() * 100}%`,
        delay: `${Math.random() * 8}s`,
        duration: `${8 + Math.random() * 4}s`,
      };

      setParticles((prev) => [...prev, newParticle]);

      // Remove old particles
      setTimeout(() => {
        setParticles((prev) => prev.filter((p) => p.id !== newParticle.id));
      }, 12000);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="particle"
          style={{
            left: particle.left,
            animationDelay: particle.delay,
            animationDuration: particle.duration,
          }}
        />
      ))}
    </div>
  );
}
