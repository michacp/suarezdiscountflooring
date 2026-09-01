import { useTranslations } from "next-intl";

type Step = { number: string; title: string; description: string };

export function ProcessSection() {
  const t = useTranslations("process");
  const steps = t.raw("steps") as Step[];

  return (
    <section className="bg-brand-navy py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-center text-sm font-semibold uppercase tracking-wide text-brand-yellow">
          {t("eyebrow")}
        </p>
        <h2 className="mt-2 text-center text-2xl font-bold text-white sm:text-3xl">
          {t("sectionTitle")}
        </h2>

        <div className="relative mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {/* línea conectora en desktop */}
          <div className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px bg-white/15 sm:block" />

          {steps.map((step) => (
            <div key={step.number} className="relative flex flex-col items-center text-center">
              <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-brand-red text-lg font-bold text-white ring-4 ring-brand-navy">
                {step.number}
              </div>
              <h3 className="mt-4 font-semibold text-white">{step.title}</h3>
              <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-white/70">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}