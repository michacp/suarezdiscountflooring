import { useTranslations } from "next-intl";
import { Home, Award, Ruler } from "lucide-react";

const BADGES = [
  { key: "familyOwned", icon: Home },
  { key: "warranty", icon: Award },
  { key: "freeMeasurement", icon: Ruler },
] as const;

export function TrustBadges({ variant = "light" }: { variant?: "light" | "dark" }) {
  const t = useTranslations("trustBadges");
  const isDark = variant === "dark";

  return (
    <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
      {BADGES.map(({ key, icon: Icon }) => (
        <div
          key={key}
          className={cnBase(isDark)}
        >
          <Icon className={isDark ? "h-4 w-4 text-brand-yellow" : "h-4 w-4 text-brand-red"} />
          <span>{t(key)}</span>
        </div>
      ))}
    </div>
  );
}

function cnBase(isDark: boolean) {
  return `flex items-center gap-2 text-sm font-medium ${
    isDark ? "text-white/90" : "text-brand-navy"
  }`;
}