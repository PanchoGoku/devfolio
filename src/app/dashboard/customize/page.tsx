'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Repo } from '@/lib/types';

const THEMES = [
  { id: 'cosmic' as const, name: 'Cosmic', desc: 'Oscuro con estrellas animadas. Gratuito.', preview: '🌌', pro: false },
  { id: 'minimal' as const, name: 'Minimal', desc: 'Blanco, limpio, profesional. Pro.', preview: '📄', pro: true },
  { id: 'bold' as const, name: 'Bold', desc: 'Colorido, vibrante, llamativo. Pro.', preview: '🎨', pro: true },
];

export default function CustomizePage() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [featured, setFeatured] = useState<number[]>([]);
  const [theme, setTheme] = useState<string>('cosmic');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [userPlan, setUserPlan] = useState<string>('free');
  const router = useRouter();

  useEffect(() => {
    fetch('/api/github/profile')
      .then(res => {
        if (!res.ok) throw new Error('Not authenticated');
        return res.json();
      })
      .catch(() => router.push('/'));

    Promise.all([
      fetch('/api/github/repos').then(r => r.json()),
    ])
      .then(([reposData]) => {
        const filtered = reposData.filter((r: any) => !r.fork).slice(0, 30);
        setRepos(filtered);
        setLoading(false);
      })
      .catch(console.error);
  }, [router]);

  const toggleFeatured = (repoId: number) => {
    setFeatured(prev =>
      prev.includes(repoId)
        ? prev.filter(id => id !== repoId)
        : [...prev, repoId]
    );
  };

  const canUseTheme = (themeId: string) => {
    if (themeId === 'cosmic') return true;
    return userPlan === 'pro' || userPlan === 'lifetime';
  };

  const handleSave = async () => {
    setSaving(true);
    const res = await fetch('/api/portfolio/update', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ featured_repos: featured, theme }),
    });
    if (res.ok) {
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }
    setSaving(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a12] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a12]">
      <header className="border-b border-white/10 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/dashboard" className="text-lg font-semibold gradient-text">DevFolio</Link>
          <span className="text-sm text-white/40">Editor de portfolio</span>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold gradient-text mb-2">Personaliza tu portfolio</h1>
            <p className="text-white/50">Tema, proyectos destacados y más.</p>
          </div>
          <button
            onClick={handleSave}
            disabled={saving}
            className="px-6 py-2 bg-amber-600 hover:bg-amber-500 disabled:bg-amber-600/50 rounded-xl text-white font-medium transition-all"
          >
            {saving ? 'Guardando...' : saved ? 'Guardado!' : 'Guardar cambios'}
          </button>
        </div>

        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-4">Tema visual</h2>
          <div className="grid grid-cols-3 gap-4">
            {THEMES.map(t => {
              const available = canUseTheme(t.id);
              return (
                <button
                  key={t.id}
                  onClick={() => {
                    if (available) setTheme(t.id);
                    else router.push('/dashboard/billing');
                  }}
                  className={`p-4 rounded-xl border-2 text-left transition-all ${
                    theme === t.id
                      ? 'border-amber-500 bg-amber-500/10'
                      : 'border-white/10 bg-white/[0.02] hover:border-white/20'
                  } ${!available ? 'opacity-50' : ''}`}
                >
                  <div className="text-3xl mb-2">{t.preview}</div>
                  <div className="font-medium text-sm">{t.name}</div>
                  <div className="text-white/40 text-xs mt-1">{t.desc}</div>
                </button>
              );
            })}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4">Proyectos destacados</h2>
          <p className="text-white/40 text-sm mb-6">
            {featured.length} seleccionados. Los que no selecciones no aparecerán en tu portfolio.
          </p>

          <div className="space-y-2">
            {repos.map((repo: any) => (
              <button
                key={repo.id}
                onClick={() => toggleFeatured(repo.id)}
                className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all text-left ${
                  featured.includes(repo.id)
                    ? 'bg-amber-500/10 border-amber-500/30'
                    : 'bg-white/[0.02] border-white/10 hover:bg-white/[0.04]'
                }`}
              >
                <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-colors shrink-0 ${
                  featured.includes(repo.id)
                    ? 'bg-amber-500 border-amber-500'
                    : 'border-white/20'
                }`}>
                  {featured.includes(repo.id) && (
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <div className="flex-1 min-w-0 text-left">
                  <div className="font-mono text-sm font-medium">{repo.name}</div>
                  {repo.description && (
                    <div className="text-white/40 text-xs truncate">{repo.description}</div>
                  )}
                </div>
                <div className="flex items-center gap-3 text-xs text-white/30 shrink-0">
                  <span>{repo.language || ''}</span>
                  <span>{repo.stargazers_count || 0} ★</span>
                </div>
              </button>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
