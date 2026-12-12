import { describe, expect, it } from 'vitest';
import { dictionaries, isLang, LANGS, type Dict, type Lang } from '@/i18n/dictionaries';

function collectStrings(value: unknown, path = ''): string[] {
  if (typeof value === 'string') return [path || 'root'];
  if (Array.isArray(value)) {
    return value.flatMap((item, i) => collectStrings(item, `${path}[${i}]`));
  }
  if (value && typeof value === 'object') {
    return Object.keys(value as Record<string, unknown>).flatMap((key) =>
      collectStrings((value as Record<string, unknown>)[key], path ? `${path}.${key}` : key)
    );
  }
  return [path || 'root'];
}

function paths(lang: Dict): Set<string> {
  return new Set(collectStrings(lang));
}

const NON_TRANSLATABLE = new Set([
  'hero.initials',
  'skills.groups[0].items[0]',
]);

describe('translation dictionaries', () => {
  it('exposes exactly EN, RU and KZ', () => {
    expect(LANGS).toEqual(['en', 'ru', 'kz']);
    expect(Object.keys(dictionaries).sort()).toEqual(['en', 'kz', 'ru']);
  });

  it('has the same translatable string paths in every language', () => {
    const en = paths(dictionaries.en);
    for (const lang of ['ru', 'kz'] as Lang[]) {
      const other = paths(dictionaries[lang]);
      const missing = [...en].filter((p) => !other.has(p) && !NON_TRANSLATABLE.has(p));
      const extra = [...other].filter((p) => !en.has(p) && !NON_TRANSLATABLE.has(p));
      expect({ lang, missing, extra }).toEqual({ lang, missing: [], extra: [] });
    }
  });

  it('translates headings differently per language', () => {
    const titles = LANGS.map((l) => dictionaries[l].about.title);
    expect(new Set(titles).size).toBe(3);
    const nav = LANGS.map((l) => dictionaries[l].nav.contact);
    expect(new Set(nav).size).toBe(3);
  });

  it('keeps Kazakh text using Kazakh characters', () => {
    const kz = dictionaries.kz;
    expect(kz.hero.tagline).toMatch(/[әғқңөұүһі]/i);
    expect(kz.about.p2).toMatch(/[әғқңөұүһі]/i);
  });

  it('detects valid and invalid language codes', () => {
    expect(isLang('en')).toBe(true);
    expect(isLang('kz')).toBe(true);
    expect(isLang('de')).toBe(false);
    expect(isLang(null)).toBe(false);
    expect(isLang(42)).toBe(false);
  });

  it('never ships invented personal data (emails, urls, phone numbers)', () => {
    const all = JSON.stringify(dictionaries);
    expect(all).not.toMatch(/[\w.+-]+@[\w-]+\.[\w.]+/);
    expect(all).not.toMatch(/https?:\/\/(?!smart)[^\s"]+/);
    expect(all).not.toMatch(/\+?\d[\d\s()-]{7,}/);
  });
});
