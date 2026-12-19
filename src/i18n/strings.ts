import type { Locale } from '../config/schema.ts';
import type { PhaseName } from '../lib/moonPhase.ts';

export interface Strings {
  skipToContent: string;
  categories: Record<'contact' | 'social' | 'community' | 'code', string>;
  switchLanguage: string;
  languageName: string;
  theme: Record<'system' | 'light' | 'dark', string>;
  opensInNewTab: string;
  copyLink: string;
  linkCopied: string;
  copyFailed: string;
  searchLinks: string;
  searchPlaceholder: string;
  noSearchResults: string;
  closeSearch: string;
  phases: Record<PhaseName, string>;
  illuminated: string;
  moonToday: string;
  heroEyebrow: string;
  phaseCaption: string;
  linksEyebrow: string;
  linksHeading: string;
  linksDescription: string;
  footerNote: string;
}

export const strings: Record<Locale, Strings> = {
  en: {
    skipToContent: 'Skip to content',
    categories: { contact: 'Contact', social: 'Social', community: 'Community', code: 'Code' },
    switchLanguage: 'Switch to Arabic',
    languageName: 'العربية',
    theme: { system: 'Theme: match system', light: 'Theme: light', dark: 'Theme: dark' },
    opensInNewTab: 'opens in a new tab',
    copyLink: 'Copy link',
    linkCopied: 'Link copied to clipboard.',
    copyFailed: 'Could not copy the link. Your browser may have blocked clipboard access.',
    searchLinks: 'Search links',
    searchPlaceholder: 'Search by name, handle, or platform…',
    noSearchResults: 'No matching links.',
    closeSearch: 'Close search',
    phases: {
      new: 'New moon',
      waxingCrescent: 'Waxing crescent',
      firstQuarter: 'First quarter',
      waxingGibbous: 'Waxing gibbous',
      full: 'Full moon',
      waningGibbous: 'Waning gibbous',
      lastQuarter: 'Last quarter',
      waningCrescent: 'Waning crescent',
    },
    illuminated: 'lit',
    moonToday: 'The moon today',
    heroEyebrow: 'A quiet corner of the internet',
    phaseCaption: 'Tonight’s sky',
    linksEyebrow: 'Around the web',
    linksHeading: 'Find me around the web',
    linksDescription: 'A few places where we can connect.',
    footerNote: 'A little corner of the internet.',
  },
  ar: {
    skipToContent: 'تخطَّ إلى المحتوى',
    categories: { contact: 'تواصل', social: 'منصات التواصل', community: 'المجتمع', code: 'الكود' },
    switchLanguage: 'التبديل إلى الإنجليزية',
    languageName: 'English',
    theme: { system: 'المظهر: حسب النظام', light: 'المظهر: فاتح', dark: 'المظهر: داكن' },
    opensInNewTab: 'يفتح في تبويب جديد',
    copyLink: 'نسخ الرابط',
    linkCopied: 'تم نسخ الرابط.',
    copyFailed: 'تعذّر نسخ الرابط. ربما منع المتصفح الوصول إلى الحافظة.',
    searchLinks: 'البحث عن رابط',
    searchPlaceholder: 'ابحث بالاسم أو المعرّف أو المنصة…',
    noSearchResults: 'لا توجد روابط مطابقة.',
    closeSearch: 'إغلاق البحث',
    phases: {
      new: 'محاق',
      waxingCrescent: 'هلال متزايد',
      firstQuarter: 'التربيع الأول',
      waxingGibbous: 'أحدب متزايد',
      full: 'بدر',
      waningGibbous: 'أحدب متناقص',
      lastQuarter: 'التربيع الأخير',
      waningCrescent: 'هلال متناقص',
    },
    illuminated: 'مضاء',
    moonToday: 'القمر اليوم',
    heroEyebrow: 'زاوية هادئة على الإنترنت',
    phaseCaption: 'سماء هذه الليلة',
    linksEyebrow: 'حساباتي على الإنترنت',
    linksHeading: 'تجدني هنا على الإنترنت',
    linksDescription: 'بعض المنصات التي يمكننا التواصل من خلالها.',
    footerNote: 'زاوية صغيرة من الإنترنت.',
  },
};
