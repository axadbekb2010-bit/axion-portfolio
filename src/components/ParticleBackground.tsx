import { useEffect, useState } from 'react';

export default function ParticleBackground() {
  const [particles, setParticles] = useState<Array<{ id: number; left: string; delay: string }>>([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100 + '%',
      delay: Math.random() * 20 + 's',
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-radial from-slate-900 via-slate-950 to-slate-950" />

      {/* Animated particles */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="particle absolute w-1 h-1 bg-cyan-400 rounded-full opacity-50"
          style={{
            left: particle.left,
            bottom: '-100px',
            animation: `particle-rise ${20 + Math.random() * 10}s linear infinite`,
            animationDelay: particle.delay,
            '--tx': (Math.random() - 0.5) * 200 + 'px',
          } as React.CSSProperties & { '--tx': string }}
        />
      ))}

      {/* Glowing orbs */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" />
      <div className="absolute bottom-40 left-20 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" />
    </div>
  );
}
