import { useTranslations } from "next-intl";
import { ShieldCheck, Clock, Hammer, Sparkles } from "lucide-react";

const ICONS = {
  transparentPricing: ShieldCheck,
  fastTurnaround: Clock,
  experiencedCraftsmen: Hammer,
  cleanWorksite: Sparkles,
} as const;

export function WhyUsSection() {
  const t = useTranslations("whyUs");
  const pointKeys = Object.keys(ICONS) as (keyof typeof ICONS)[];

  return (
    <section className="bg-surface-bg py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-center text-2xl font-bold text-brand-navy sm:text-3xl">
          {t("title")}
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pointKeys.map((key) => {
            const Icon = ICONS[key];
            return (
              <div
                key={key}
                className="animate-fade-up rounded-2xl bg-surface-card p-6 shadow-sm ring-1 ring-black/5 transition hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-navy/5">
                  <Icon className="h-5 w-5 text-brand-red" strokeWidth={2} />
                </div>
                <h3 className="mt-4 font-semibold text-brand-navy">
                  {t(`points.${key}.title`)}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {t(`points.${key}.description`)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}