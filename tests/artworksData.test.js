import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  ARTWORKS_DATA,
  ARTWORK_CATEGORIES,
  COMMISSION_TIERS,
} from '../src/data/artworksData';

describe('artworksData integrity', () => {
  it('contains 26 unique artworks with valid categories and metadata', () => {
    expect(ARTWORKS_DATA).toHaveLength(26);

    const validCategoryIds = new Set(
      ARTWORK_CATEGORIES.filter((c) => c.id !== 'all').map((c) => c.id),
    );
    const ids = new Set();
    const slugs = new Set();

    for (const artwork of ARTWORKS_DATA) {
      expect(artwork.id).toBeTruthy();
      expect(artwork.slug).toBeTruthy();
      expect(artwork.title).toBeTruthy();
      expect(artwork.medium).toBeTruthy();
      expect(artwork.year).toMatch(/^\d{4}$/);
      expect(validCategoryIds.has(artwork.category)).toBe(true);
      expect(Array.isArray(artwork.tags)).toBe(true);
      expect(artwork.tags.length).toBeGreaterThan(0);

      expect(ids.has(artwork.id)).toBe(false);
      expect(slugs.has(artwork.slug)).toBe(false);
      ids.add(artwork.id);
      slugs.add(artwork.slug);
    }
  });

  it('points every artwork preview and high-res file to an existing asset in public/', () => {
    const publicDir = path.resolve(process.cwd(), 'public');

    for (const artwork of ARTWORKS_DATA) {
      const previewRelative = artwork.image.replace(/^\//, '');
      const highResRelative = artwork.highResImage.replace(/^\//, '');

      expect(fs.existsSync(path.join(publicDir, previewRelative))).toBe(true);
      expect(fs.existsSync(path.join(publicDir, highResRelative))).toBe(true);
    }
  });

  it('defines valid commission tiers', () => {
    expect(COMMISSION_TIERS.length).toBeGreaterThanOrEqual(4);
    for (const tier of COMMISSION_TIERS) {
      expect(tier.id).toBeTruthy();
      expect(tier.name).toBeTruthy();
      expect(tier.leadTime).toBeTruthy();
      expect(Array.isArray(tier.mediums)).toBe(true);
    }
  });
});
