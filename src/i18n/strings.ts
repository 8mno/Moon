import type { Locale } from '../config/schema.ts';
import type { PhaseName } from '../lib/moonPhase.ts';

export interface Strings {
  skipToContent: string;
  categories: Record<'contact' | 'social' | 'community' | 'code', string>;
  switchLanguage: string;
  languageName: string;
  theme: Record<'system' | 'light' | 'dark', string>;
  opensInNewTab: string;
  phases: Record<PhaseName, string>;
  illuminated: string;
  moonToday: string;
}

export const strings: Record<Locale, Strings> = {
  en: {
    skipToContent: 'Skip to content',
    categories: { contact: 'Contact', social: 'Social', community: 'Community', code: 'Code' },
    switchLanguage: 'Switch to Arabic',
    languageName: 'العربية',
    theme: { system: 'Theme: match system', light: 'Theme: light', dark: 'Theme: dark' },
    opensInNewTab: 'opens in a new tab',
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
  },
  ar: {
    skipToContent: 'تخطَّ إلى المحتوى',
    categories: { contact: 'تواصل', social: 'منصات التواصل', community: 'المجتمع', code: 'الكود' },
    switchLanguage: 'التبديل إلى الإنجليزية',
    languageName: 'English',
    theme: { system: 'المظهر: حسب النظام', light: 'المظهر: فاتح', dark: 'المظهر: داكن' },
    opensInNewTab: 'يفتح في تبويب جديد',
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
  },
};
