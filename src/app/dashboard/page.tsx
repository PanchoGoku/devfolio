'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';

interface GitHubUser {
  login: string;
  avatar_url: string;
  name: string;
  bio: string;
}

interface SyncStatus {
  syncing: boolean;
  stats: { repos: number; languages: number; contributions: number } | null;
  error: string | null;
}

export default function DashboardPage() {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [sync, setSync] = useState<SyncStatus>({ syncing: false, stats: null, error: null });
  const [copied, setCopied] = useState(false);
  const router = useRouter();
  const searchParams = typeof window !== 'undefined' ? new URL(window.location.href).searchParams : null;
  const shouldSync = searchParams?.get('sync') === 'true';

  useEffect(() => {
    fetch('/api/github/profile')
      .then(res => {
        if (!res.ok) throw new Error('Not authenticated');
        return res.json();
      })
      .then(data => {
        setUser(data);
        setLoading(false);
      })
      .catch(() => {
        router.push('/');
      });
  }, [router]);

  useEffect(() => {
    if (shouldSync && !sync.stats) {
      triggerSync();
    }
  }, [shouldSync]);

  const triggerSync = async () => {
    setSync(prev => ({ ...prev, syncing: true, error: null }));
    try {
      const res = await fetch('/api/github/sync', { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        setSync({ syncing: false, stats: data.stats, error: null });
      } else {
        setSync({ syncing: false, stats: null, error: data.error });
      }
    } catch {
      setSync({ syncing: false, stats: null, error: 'Error de conexión' });
    }
  };

  const copyLink = () => {
    if (user) {
      navigator.clipboard.writeText(`${window.location.origin}/${user.login}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a12] flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-2 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-white/50">Cargando tu portfolio...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a12]">
      <header className="border-b border-white/10 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-lg font-semibold gradient-text">DevFolio</Link>
          <div className="flex items-center gap-4">
            <Link
              href={`/${user?.login}`}
              className="text-sm text-white/50 hover:text-white/70 transition-colors"
            >
              Ver portfolio
            </Link>
            <Link
              href="/dashboard/billing"
              className="text-sm text-white/50 hover:text-white/70 transition-colors"
            >
              Plan
            </Link>
            {user && (
              <img src={user.avatar_url} alt="" className="w-8 h-8 rounded-full" />
            )}
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-10">
          <h1 className="text-3xl font-bold mb-2 gradient-text">
            Bienvenido, {user?.name || user?.login}
          </h1>
          <p className="text-white/50">
            Tu portfolio: <a href={`/${user?.login}`} className="text-amber-400 hover:underline">/{user?.login}</a>
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10">
            <h2 className="font-semibold mb-4">Personalizar</h2>
            <p className="text-white/40 text-sm mb-4">Elige temas, proyectos destacados y más.</p>
            <Link
              href="/dashboard/customize"
              className="inline-flex items-center gap-2 text-sm text-amber-400 hover:text-amber-300 transition-colors"
            >
              Ir al editor
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10">
            <h2 className="font-semibold mb-4">Sincronización con GitHub</h2>
            {sync.syncing ? (
              <div className="flex items-center gap-3 text-white/50 text-sm">
                <div className="w-4 h-4 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
                Sincronizando repositorios...
              </div>
            ) : sync.stats ? (
              <div className="text-sm space-y-1">
                <p className="text-white/50">
                  <span className="text-green-400">Sincronizado</span>
                </p>
                <p className="text-white/30 text-xs">
                  {sync.stats.repos} repositorios · {sync.stats.languages} lenguajes · {sync.stats.contributions} contribuciones
                </p>
              </div>
            ) : sync.error ? (
              <p className="text-red-400 text-sm">{sync.error}</p>
            ) : (
              <p className="text-white/40 text-sm mb-3">Listo para sincronizar tus datos de GitHub.</p>
            )}
            <button
              onClick={triggerSync}
              disabled={sync.syncing}
              className="mt-3 inline-flex items-center gap-2 text-sm text-amber-400 hover:text-amber-300 transition-colors disabled:opacity-50"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              {sync.syncing ? 'Sincronizando...' : 'Sincronizar ahora'}
            </button>
          </div>

          <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10">
            <h2 className="font-semibold mb-4">Compartir</h2>
            <p className="text-white/40 text-sm mb-4">Comparte tu portfolio con reclutadores.</p>
            <button
              onClick={copyLink}
              className="inline-flex items-center gap-2 text-sm text-amber-400 hover:text-amber-300 transition-colors"
            >
              {copied ? (
                <>Link copiado!</>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                  Copiar link
                </>
              )}
            </button>
          </div>

          <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10">
            <h2 className="font-semibold mb-4">Plan actual</h2>
            <p className="text-white/40 text-sm mb-1">Gratuito — 1 tema, 3 proyectos destacados</p>
            <Link
              href="/dashboard/billing"
              className="inline-flex items-center gap-2 text-sm text-amber-400 hover:text-amber-300 transition-colors"
            >
              Mejorar plan
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>

        <div className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-amber-500/5 to-transparent border border-amber-500/20">
          <h2 className="font-semibold mb-2">Pro tip</h2>
          <p className="text-white/40 text-sm">
            Añade tu portfolio a tu perfil de GitHub creando un badge. 
            <br />Ve a tu README de GitHub y agrega:
          </p>
          <code className="block mt-2 p-3 rounded-lg bg-black/30 text-xs text-amber-400/80 font-mono">
            [![DevFolio](https://devfolio.app/badge.svg)](https://devfolio.app/{user?.login})
          </code>
        </div>
      </main>
    </div>
  );
}
