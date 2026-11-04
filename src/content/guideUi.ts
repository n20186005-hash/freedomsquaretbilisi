/**
 * გზამკვლევის გვერდების შაბლონური (chrome) ტექსტები.
 *
 * მთავარი ლექსიკონი (`src/i18n.ts`) აღწერს საწყის გვერდს; ეს ფაილი
 * შეიცავს მხოლოდ დამატებითი გვერდებისთვის საჭირო ერთეულებს —
 * ერთი და იგივე კლავიშებით სამივე ენაზე (ka / en / ru).
 */
import type { Locale } from '../i18n';
import type { Cluster } from './types';

export interface GuideUi {
  /** ნავიგაციის/breadcrumb-ის ეტიკეტი. */
  guides: string;
  /** ჰაბ-სექციის სათაური საწყის გვერდზე. */
  guidesTitle: string;
  guidesLead: string;
  relatedTitle: string;
  relatedLead: string;
  keyFacts: string;
  onThisPage: string;
  faqKicker: string;
  faqTitle: string;
  backToMain: string;
  openInMaps: string;
  /** მონაცემთა გადამოწმების შენიშვნა (E-E-A-T). */
  verifiedNote: string;
  /** დამოუკიდებელი, არაოფიციალური სტატუსის შენიშვნა. */
  independentNote: string;
  /** კლასტერების ლოკალიზებული სახელები. */
  clusterNames: Record<Cluster, string>;
}

export const guideUi: Record<Locale, GuideUi> = {
  ka: {
    guides: 'გზამკვლევები',
    guidesTitle: 'თავისუფლების მოედნის გზამკვლევები',
    guidesLead:
      'მოკლე, ფაქტებზე დაფუძნებული გვერდები: როგორ მიხვიდეთ, რა ისტორია უდევს მოედანს, რა არის ახლოს და როგორ დაგეგმოთ ვიზიტი.',
    relatedTitle: 'დაკავშირებული გზამკვლევები',
    relatedLead: 'გააგრძელეთ იმავე თემით ან გადადით შემდეგ პრაქტიკულ ნაბიჯზე.',
    keyFacts: 'ძირითადი ფაქტები',
    onThisPage: 'ამ გვერდზე',
    faqKicker: 'კითხვა-პასუხი',
    faqTitle: 'ხშირად დასმული კითხვები',
    backToMain: 'მთავარი გზამკვლევი',
    openInMaps: 'Google Maps-ში გახსნა',
    verifiedNote:
      'მისამართი, Plus Code, კოორდინატები და რეიტინგი გადამოწმებულია Google Maps-ის საჯარო ჩანაწერთან.',
    independentNote:
      'ეს დამოუკიდებელი, არაოფიციალური გზამკვლევია და არ წარმოადგენს რომელიმე სახელმწიფო ორგანოს.',
    clusterNames: {
      reach: 'მისვლა და ორიენტაცია',
      history: 'ისტორია და მნიშვნელობა',
      nearby: 'ახლომდებარე ადგილები',
      practical: 'პრაქტიკული დაგეგმვა',
    },
  },
  en: {
    guides: 'Guides',
    guidesTitle: 'Freedom Square guides',
    guidesLead:
      'Short, fact-checked pages on how to get there, the history behind the square, what is nearby and how to plan the visit.',
    relatedTitle: 'Related guides',
    relatedLead: 'Keep reading on the same topic, or move on to the next practical step.',
    keyFacts: 'Key facts',
    onThisPage: 'On this page',
    faqKicker: 'FAQ',
    faqTitle: 'Frequently asked questions',
    backToMain: 'Main guide',
    openInMaps: 'Open in Google Maps',
    verifiedNote:
      'The address, Plus Code, coordinates and rating are checked against the public Google Maps listing.',
    independentNote: 'This is an independent, unofficial guide and is not affiliated with any government body.',
    clusterNames: {
      reach: 'Getting there & orientation',
      history: 'History & meaning',
      nearby: 'Nearby places & routes',
      practical: 'Practical planning',
    },
  },
  ru: {
    guides: 'Гиды',
    guidesTitle: 'Путеводители по Площади Свободы',
    guidesLead:
      'Короткие страницы с проверенными фактами: как добраться, история площади, что рядом и как спланировать визит.',
    relatedTitle: 'Похожие путеводители',
    relatedLead: 'Продолжите ту же тему или перейдите к следующему практическому шагу.',
    keyFacts: 'Ключевые факты',
    onThisPage: 'На этой странице',
    faqKicker: 'Вопросы',
    faqTitle: 'Частые вопросы',
    backToMain: 'Основной путеводитель',
    openInMaps: 'Открыть в Google Maps',
    verifiedNote:
      'Адрес, Plus Code, координаты и рейтинг сверены с публичной карточкой Google Maps.',
    independentNote: 'Это независимый неофициальный путеводитель, не связанный с государственными органами.',
    clusterNames: {
      reach: 'Как добраться и ориентирование',
      history: 'История и значение',
      nearby: 'Что рядом и маршруты',
      practical: 'Практическая подготовка',
    },
  },
};
