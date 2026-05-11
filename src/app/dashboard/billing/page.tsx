'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const PLANS = [
  {
    id: 'monthly',
    name: 'Pro Mensual',
    price: '$5',
    period: '/mes',
    priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_MONTHLY || 'price_monthly',
    description: 'Facturado mensualmente. Cancela cuando quieras.',
  },
  {
    id: 'yearly',
    name: 'Pro Anual',
    price: '$49',
    period: '/año',
    priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_YEARLY || 'price_yearly',
    description: 'Ahorras $11 al año. 2 meses gratis.',
    popular: true,
  },
  {
    id: 'lifetime',
    name: 'Lifetime',
    price: '$79',
    period: 'una vez',
    priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_LIFETIME || 'price_lifetime',
    description: 'Paga una vez, úsalo siempre. Pro para siempre.',
  },
];

export default function BillingPage() {
  const [loading, setLoading] = useState<string | null>(null);
  const router = useRouter();

  const handleSubscribe = async (priceId: string, mode: string) => {
    setLoading(priceId);
    try {
      const res = await fetch('/api/stripe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ priceId, mode }),
      });
      const data = await res.json();
      if (data.url) window.location.href = data.url;
    } catch (error) {
      console.error('Error:', error);
    }
    setLoading(null);
  };

  return (
    <div className="min-h-screen bg-[#0a0a12]">
      <header className="border-b border-white/10 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/dashboard" className="text-lg font-semibold gradient-text">DevFolio</Link>
          <span className="text-sm text-white/40">Planes</span>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold gradient-text mb-2">Mejora tu plan</h1>
          <p className="text-white/50">Desbloquea todas las funcionalidades de DevFolio.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-2xl p-6 border transition-all ${
                plan.popular
                  ? 'bg-gradient-to-b from-amber-500/10 to-transparent border-amber-500/30 scale-105'
                  : 'bg-white/[0.03] border-white/10'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-amber-500 text-black text-xs font-semibold rounded-full">
                  Recomendado
                </div>
              )}

              <h3 className="font-semibold mb-1">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-3xl font-bold">{plan.price}</span>
                <span className="text-white/40 text-sm">{plan.period}</span>
              </div>
              <p className="text-white/40 text-sm mb-6">{plan.description}</p>

              <button
                onClick={() => handleSubscribe(plan.priceId, plan.id === 'lifetime' ? 'lifetime' : 'subscription')}
                disabled={loading === plan.priceId}
                className={`w-full py-2.5 rounded-xl text-sm font-medium transition-all ${
                  plan.popular
                    ? 'bg-amber-600 hover:bg-amber-500 text-white'
                    : 'bg-white/10 hover:bg-white/20 text-white/70'
                } disabled:opacity-50`}
              >
                {loading === plan.priceId ? 'Redirigiendo...' : `Elegir ${plan.name}`}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 rounded-2xl bg-white/[0.02] border border-white/10">
          <h3 className="font-semibold mb-2">¿Qué incluye Pro?</h3>
          <div className="grid sm:grid-cols-2 gap-3 text-sm text-white/50">
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg>
              Todos los temas visuales
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg>
              Dominio personalizado
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg>
              Proyectos ilimitados
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg>
              AI bio automática
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg>
              Exportar PDF resume
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg>
              Analytics de visitas
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
