"use client";

import { useState, useEffect, useRef } from 'react';

const mockProjects = [
  { name: 'emotional-garden', desc: 'Jardín emocional colaborativo en tiempo real', lang: 'JavaScript', stars: 42, color: '#f1e05a' },
  { name: 'devfolio', desc: 'Portfolio automático desde GitHub', lang: 'TypeScript', stars: 28, color: '#3178c6' },
  { name: 'api-server', desc: 'REST API para gestión de usuarios', lang: 'Python', stars: 15, color: '#3572A5' },
  { name: 'react-dashboard', desc: 'Dashboard interactivo con gráficos', lang: 'TypeScript', stars: 33, color: '#3178c6' },
];

export default function Demo() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="demo" ref={ref} className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 gradient-text">Así se ve</h2>
          <p className="text-white/50">Conecta GitHub y esto aparece automáticamente.</p>
        </div>

        <div className={`relative rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.03] to-transparent p-8 transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-400 to-purple-500 flex items-center justify-center text-2xl font-bold">
              D
            </div>
            <div>
              <h3 className="text-xl font-semibold">devuser</h3>
              <p className="text-white/40 text-sm">Full-stack developer · 42 repos · 1.2k stars</p>
            </div>
            <div className="ml-auto flex gap-2">
              {['cosmic', 'minimal', 'bold'].map((t) => (
                <span key={t} className="px-3 py-1 rounded-full text-xs bg-white/10 text-white/50 capitalize">{t}</span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {['JavaScript', 'TypeScript', 'Python', 'React', 'Node.js', 'Next.js', 'Tailwind', 'PostgreSQL'].map((skill) => (
              <span key={skill} className="px-3 py-1 rounded-lg text-sm bg-white/10 text-white/70">{skill}</span>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {mockProjects.map((p, i) => (
              <div key={i} className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: p.color }} />
                  <span className="font-mono text-sm">{p.name}</span>
                  <span className="ml-auto flex items-center gap-1 text-white/40 text-xs">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                    {p.stars}
                  </span>
                </div>
                <p className="text-white/40 text-xs">{p.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <div className="flex gap-1">
              {Array.from({ length: 52 }).map((_, i) => (
                <div key={i} className="flex flex-col gap-0.5">
                  {Array.from({ length: 7 }).map((_, j) => (
                    <div
                      key={j}
                      className="w-2.5 h-2.5 rounded-sm"
                      style={{
                        backgroundColor: Math.random() > 0.5
                          ? ['rgba(255,255,255,0.05)', 'rgba(74,222,128,0.3)', 'rgba(74,222,128,0.5)', 'rgba(74,222,128,0.7)'][Math.floor(Math.random() * 4)]
                          : 'rgba(255,255,255,0.03)'
                      }}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
