/**
 * გზამკვლევის (guides) გვერდების ტიპები.
 *
 * თითოეული დამატებითი გვერდი აღწერილია როგორც `PageDef` და შეიცავს
 * სამივე ენის ტექსტს (`copy`) — 1:1 მრავალენოვანი სტრუქტურისთვის.
 * ტექსტი ენობრივად სუფთა უნდა იყოს: ka ქართული, en ინგლისური, ru რუსული.
 */
import type { Locale } from '../i18n';

/** კონტენტის ჯგუფი (ჰაბის სექცია). */
export type Cluster = 'reach' | 'history' | 'nearby' | 'practical';

/** სტატიის ერთი ქვესექცია. */
export interface Section {
  /** ქვესათაური (h2). */
  h: string;
  /** 1–3 მოკლე აბზაცი. */
  p: string[];
  /** სურვილისამებრ სია. */
  ul?: string[];
}

/** ერთი კითხვა-პასუხი. */
export interface Faq {
  q: string;
  a: string;
}

/** ერთი გვერდის ტექსტი ერთ ენაზე. */
export interface PageCopy {
  /** <title> — მაქს. ~60 სიმბოლო. */
  title: string;
  /** meta description — 120–160 სიმბოლო. */
  description: string;
  /** H1 — გვერდის მთავარი კითხვა/თემა. */
  h1: string;
  /** მცირე ზედა წარწერა (eyebrow). */
  kicker: string;
  /** არსებითი ერთი-ორი წინადადება: პირდაპირი პასუხი. */
  lede: string;
  sections: Section[];
  faq: Faq[];
}

/** გვერდის სრული განსაზღვრება (slug + კავშირები + სამივე ენა). */
export interface PageDef {
  /** URL სეგმენტი (ენისგან დამოუკიდებელი). */
  slug: string;
  cluster: Cluster;
  /** დაკავშირებული გვერდების slug-ები (იგივე სიიდან). */
  related: string[];
  copy: Record<Locale, PageCopy>;
}
