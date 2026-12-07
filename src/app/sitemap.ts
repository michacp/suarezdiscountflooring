import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { SITE } from '@/shared/config/site';
import { localizedPath } from '@/shared/seo/buildMetadata';

const PATHS = ['/', '/services', '/gallery'];

export default function sitemap(): MetadataRoute.Sitemap {
    return PATHS.flatMap((path) =>
        routing.locales.map((locale) => ({
            url: `${SITE.url}${localizedPath(locale, path)}`,
            changeFrequency: path === '/' ? ('weekly' as const) : ('monthly' as const),
            priority: path === '/' ? 1 : 0.7,
            alternates: {
                languages: Object.fromEntries(
                    routing.locales.map((l) => [l, `${SITE.url}${localizedPath(l, path)}`])
                ),
            },
        }))
    );
}