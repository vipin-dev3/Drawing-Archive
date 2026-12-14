import { describe, expect, it } from 'vitest';
import { DEFAULT_THEME_ID, THEMES, getTheme } from '../src/data/themesData';

describe('themesData', () => {
  it('exposes 5 curated themes with atelier as default', () => {
    expect(DEFAULT_THEME_ID).toBe('atelier');
    expect(THEMES.map((t) => t.id)).toEqual([
      'atelier',
      'light',
      'darkroom',
      'midnight',
      'sepia',
    ]);
  });

  it('marks only Gallery Daylight as a light theme', () => {
    const lightThemes = THEMES.filter((t) => t.isLight);
    expect(lightThemes).toHaveLength(1);
    expect(lightThemes[0].id).toBe('light');
  });

  it('returns the matching theme or falls back to the default theme', () => {
    expect(getTheme('midnight').name).toBe('Midnight Sapphire');
    expect(getTheme('light').isLight).toBe(true);
    expect(getTheme('non-existent-theme').id).toBe(DEFAULT_THEME_ID);
  });
});
