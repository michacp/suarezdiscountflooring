import { useTranslations } from "next-intl";
import { MapPin } from "lucide-react";

export function ServiceAreaSection() {
  const t = useTranslations("serviceArea");
  const cities = t.raw("citiesList") as string[];

  return (
    <section className="bg-surface-bg py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-red">
          {t("eyebrow")}
        </p>
        <h2 className="mt-2 text-2xl font-bold text-brand-navy sm:text-3xl">
          {t("title")}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-slate-600">{t("subtitle")}</p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {cities.map((city) => (
            <span
              key={city}
              className="inline-flex items-center gap-1.5 rounded-btn bg-surface-card px-4 py-2 text-sm font-medium text-brand-navy shadow-sm ring-1 ring-black/5"
            >
              <MapPin className="h-3.5 w-3.5 text-brand-red" />
              {city}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}