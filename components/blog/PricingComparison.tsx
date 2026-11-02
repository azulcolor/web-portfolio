"use client";

import React from "react";

interface OptionItem {
  name: string;
  subtitle: string;
  costInitial: string;
  costMonthly: string;
  speed: string;
  speedBadge: "warning" | "caution" | "optimal";
  seo: string;
  seoBadge: "warning" | "caution" | "optimal";
  differentiation: string;
  isRecommended?: boolean;
}

const options: OptionItem[] = [
  {
    name: "Wix / Squarespace",
    subtitle: "Plantilla DIY por suscripción",
    costInitial: "$0 - $1,500 MXN",
    costMonthly: "$200 - $800 MXN",
    speed: "4 - 8 seg en móvil",
    speedBadge: "caution",
    seo: "Muy limitado",
    seoBadge: "caution",
    differentiation: "Nula (plantilla prediseñada)",
    isRecommended: false,
  },
  {
    name: "WordPress con Plantilla",
    subtitle: "Freelancer o agencia low-cost",
    costInitial: "$3,000 - $12,000 MXN",
    costMonthly: "$300 - $800 MXN (hosting + parches)",
    speed: "3 - 6 seg en móvil",
    speedBadge: "warning",
    seo: "Parcial / depende de plugins",
    seoBadge: "warning",
    differentiation: "Baja (ThemeForest duplicado)",
    isRecommended: false,
  },
  {
    name: "Agencia Tradicional",
    subtitle: "Equipo amplio y procesos largos",
    costInitial: "$25,000 - $80,000+ MXN",
    costMonthly: "$1,500 - $5,000 MXN",
    speed: "Variable según tecnología",
    speedBadge: "warning",
    seo: "Bueno a profesional",
    seoBadge: "optimal",
    differentiation: "Alta (diseño propio)",
    isRecommended: false,
  },
  {
    name: "Desarrollo a Medida (Next.js)",
    subtitle: "Freelance senior especializado",
    costInitial: "$8,500 - $25,000 MXN",
    costMonthly: "$0 - $300 MXN (sin ataduras)",
    speed: "< 1.2 seg en móvil (Core Web Vitals verdes)",
    speedBadge: "optimal",
    seo: "Óptimo de raíz (código limpio + Schema)",
    seoBadge: "optimal",
    differentiation: "100% personalizada y única",
    isRecommended: true,
  },
];

function Badge({ label, type }: { label: string; type: "warning" | "caution" | "optimal" }) {
  if (type === "optimal") {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-forest/10 text-forest border border-forest/20">
        <span className="w-1.5 h-1.5 rounded-full bg-forest" />
        {label}
      </span>
    );
  }
  if (type === "warning") {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-caramel/20 text-mocha border border-caramel/30">
        <span className="w-1.5 h-1.5 rounded-full bg-caramel" />
        {label}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-sand text-text-secondary border border-sand">
      <span className="w-1.5 h-1.5 rounded-full bg-text-muted" />
      {label}
    </span>
  );
}

export default function PricingComparison() {
  return (
    <div className="my-12 not-prose">
      {/* Mobile view: warm minimalist cards */}
      <div className="grid grid-cols-1 gap-4 md:hidden">
        {options.map((opt) => (
          <div
            key={opt.name}
            className={`p-5 rounded-2xl transition-all duration-300 ${
              opt.isRecommended
                ? "bg-gradient-to-b from-cream via-sand/40 to-mint/15 border-2 border-forest/40 shadow-md shadow-forest/5 relative overflow-hidden"
                : "bg-cream/60 border border-sand/80 shadow-xs"
            }`}
          >
            {opt.isRecommended && (
              <div className="absolute top-0 right-0">
                <span className="inline-block bg-forest text-cream text-[11px] font-medium tracking-wide uppercase px-3 py-1 rounded-bl-xl shadow-xs">
                  Recomendado
                </span>
              </div>
            )}

            <div className="mb-4">
              <h4 className="font-display text-xl font-bold text-charcoal leading-snug">
                {opt.name}
              </h4>
              <p className="text-xs text-text-muted mt-0.5">{opt.subtitle}</p>
            </div>

            <div className="space-y-3 pt-3 border-t border-sand/70 text-sm">
              <div className="flex justify-between items-baseline gap-2">
                <span className="text-text-muted text-xs">Costo inicial</span>
                <span className="font-semibold text-charcoal">{opt.costInitial}</span>
              </div>
              <div className="flex justify-between items-baseline gap-2">
                <span className="text-text-muted text-xs">Mantenimiento</span>
                <span className="text-text-secondary text-right">{opt.costMonthly}</span>
              </div>
              <div className="flex justify-between items-center gap-2">
                <span className="text-text-muted text-xs">Velocidad</span>
                <Badge label={opt.speed} type={opt.speedBadge} />
              </div>
              <div className="flex justify-between items-center gap-2">
                <span className="text-text-muted text-xs">SEO</span>
                <Badge label={opt.seo} type={opt.seoBadge} />
              </div>
              <div className="flex justify-between items-baseline gap-2">
                <span className="text-text-muted text-xs">Diferenciación</span>
                <span className="text-xs text-text-secondary text-right">{opt.differentiation}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop view: editorial minimalist table */}
      <div className="hidden md:block overflow-hidden rounded-3xl border border-sand bg-cream/50 shadow-xs">
        <table className="w-full text-left text-sm border-collapse">
          <thead>
            <tr className="border-b border-sand bg-sand/40">
              <th className="py-4 px-5 font-display text-base font-bold text-charcoal">
                Opción de desarrollo
              </th>
              <th className="py-4 px-4 font-display text-base font-bold text-charcoal">
                Inversión inicial
              </th>
              <th className="py-4 px-4 font-display text-base font-bold text-charcoal">
                Mensualidad
              </th>
              <th className="py-4 px-4 font-display text-base font-bold text-charcoal">
                Velocidad móvil
              </th>
              <th className="py-4 px-4 font-display text-base font-bold text-charcoal">
                SEO real
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-sand/60">
            {options.map((opt) => (
              <tr
                key={opt.name}
                className={`transition-colors ${
                  opt.isRecommended
                    ? "bg-mint/10 hover:bg-mint/15 font-normal"
                    : "hover:bg-sand/20"
                }`}
              >
                <td className="py-4 px-5">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-charcoal">{opt.name}</span>
                    {opt.isRecommended && (
                      <span className="px-2 py-0.5 text-[10px] uppercase font-bold tracking-wider rounded-full bg-forest text-cream">
                        Ideal
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-text-muted mt-0.5">{opt.subtitle}</div>
                </td>
                <td className="py-4 px-4 font-medium text-charcoal whitespace-nowrap">
                  {opt.costInitial}
                </td>
                <td className="py-4 px-4 text-text-secondary text-xs leading-relaxed">
                  {opt.costMonthly}
                </td>
                <td className="py-4 px-4">
                  <Badge label={opt.speed} type={opt.speedBadge} />
                </td>
                <td className="py-4 px-4">
                  <Badge label={opt.seo} type={opt.seoBadge} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

