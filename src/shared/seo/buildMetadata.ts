import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { SITE } from '@/shared/config/site';

// Respeta localePrefix 'as-needed': inglés sin prefijo, español con /es
export function localizedPath(locale: string, path: string) {
    if (locale === routing.defaultLocale) return path;
    return path === '/' ? `/${locale}` : `/${locale}${path}`;
}

type SeoPage = 'home' | 'services' | 'gallery';

export async function buildMetadata({
    locale,
    path,
    page,
}: {
    locale: string;
    path: string;
    page: SeoPage;
}): Promise<Metadata> {
    const t = await getTranslations({ locale, namespace: 'seo' });
    const title = t(`${page}.title`, { state: SITE.state });
    const description = t(`${page}.description`, { state: SITE.state });
    const url = localizedPath(locale, path);

    const languages: Record<string, string> = Object.fromEntries(
        routing.locales.map((l) => [l, localizedPath(l, path)])
    );
    languages['x-default'] = localizedPath(routing.defaultLocale, path);

    return {
        title,
        description,
        alternates: { canonical: url, languages },
        openGraph: {
            title,
            description,
            url,
            siteName: SITE.name,
            type: 'website',
            locale: locale === 'es' ? 'es_US' : 'en_US',
            images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: SITE.name }],
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: [SITE.ogImage],
        },
    };
}