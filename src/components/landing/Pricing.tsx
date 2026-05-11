"use client";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "para siempre",
    description: "Perfecto para empezar y tener presencia profesional.",
    features: [
      "1 tema (Cosmic)",
      "Subdominio devfolio.app",
      "GitHub sync automático",
      "3 proyectos destacados",
      "Gráfico de contribuciones",
    ],
    cta: "Crear gratis",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$5",
    period: "/mes",
    description: "Para developers que toman su carrera en serio.",
    features: [
      "Todos los temas (Cosmic, Minimal, Bold)",
      "Dominio personalizado",
      "Proyectos ilimitados",
      "AI bio automática",
      "Analytics de visitas",
      "Exportar PDF (resume)",
      "Sin marca DevFolio",
    ],
    cta: "Ir a Pro",
    highlighted: true,
  },
  {
    name: "Lifetime",
    price: "$79",
    period: "una vez",
    description: "Pro para siempre. Un solo pago, beneficio vitalicio.",
    features: [
      "Todo lo de Pro",
      "Sin suscripción mensual",
      "Prioridad en features nuevos",
      "Badge 'Early Supporter'",
      "Soporte prioritario",
    ],
    cta: "Lifetime acceso",
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 gradient-text">
            Precios simples, sin sorpresas
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto">
            Empieza gratis. Actualiza cuando quieras. Sin contratos, sin compromiso.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`relative rounded-2xl p-8 border transition-all duration-300 ${
                plan.highlighted
                  ? 'bg-gradient-to-b from-amber-500/10 to-transparent border-amber-500/30 scale-105'
                  : 'bg-white/[0.03] border-white/10 hover:border-white/20'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-amber-500 text-black text-xs font-semibold rounded-full">
                  Más popular
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-semibold mb-1">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-white/40 text-sm">{plan.period}</span>
                </div>
                <p className="text-white/50 text-sm mt-2">{plan.description}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-3 text-sm text-white/60">
                    <svg className="w-4 h-4 text-green-400 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-xl font-semibold text-sm transition-all ${
                  plan.highlighted
                    ? 'bg-gradient-to-r from-amber-600 to-amber-500 text-white hover:from-amber-500 hover:to-amber-400'
                    : 'bg-white/10 text-white/70 hover:bg-white/20'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
