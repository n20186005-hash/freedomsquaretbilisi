/**
 * გზამკვლევის გვერდების საერთო ინდექსი.
 *
 * ოთხი კლასტერის ფაილი (reach / history / nearby / practical) აერთიანებს
 * ყველა დამატებით გვერდს. აქედან გენერირდება სამივე ენის მარშრუტები,
 * დაკავშირებული ბმულები და sitemap-ის ჩანაწერები.
 */
import type { Locale } from '../i18n';
import type { Cluster, PageDef } from './types';
import reach from './reach';
import history from './history';
import nearby from './nearby';
import practical from './practical';

export const GUIDES: PageDef[] = [...reach, ...history, ...nearby, ...practical];

/** სწრაფი ძებნა slug-ით (დაკავშირებული ბმულებისთვის). */
export const GUIDES_BY_SLUG: Map<string, PageDef> = new Map(GUIDES.map((page) => [page.slug, page]));

/** კლასტერების საჯარო თანმიმდევრობა (ჰაბისთვის). */
export const CLUSTERS: Cluster[] = ['reach', 'history', 'nearby', 'practical'];

export function guidesByCluster(cluster: Cluster): PageDef[] {
  return GUIDES.filter((page) => page.cluster === cluster);
}

/**
 * გვერდის ფართი ენის მიხედვით:
 * ka → „/<slug>/“, en → „/en/<slug>/“, ru → „/ru/<slug>/“.
 */
export function guidePath(locale: Locale, slug: string): string {
  const base = locale === 'ka' ? '/' : `/${locale}/`;
  return `${base}${slug}/`;
}
