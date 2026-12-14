import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { downloadArtwork } from '../src/utils/downloadHelper';

describe('downloadArtwork', () => {
  const originalFetch = globalThis.fetch;
  const originalCreateObjectURL = window.URL.createObjectURL;
  const originalRevokeObjectURL = window.URL.revokeObjectURL;

  beforeEach(() => {
    window.URL.createObjectURL = vi.fn(() => 'blob:mock-artwork-url');
    window.URL.revokeObjectURL = vi.fn();
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
    window.URL.createObjectURL = originalCreateObjectURL;
    window.URL.revokeObjectURL = originalRevokeObjectURL;
    vi.restoreAllMocks();
  });

  it('downloads via blob URL and preserves the original filename', async () => {
    const mockBlob = new Blob(['image-bytes'], { type: 'image/png' });
    globalThis.fetch = vi.fn().mockResolvedValue({
      blob: () => Promise.resolve(mockBlob),
    });

    const appendSpy = vi.spyOn(document.body, 'appendChild');
    const result = await downloadArtwork('/artworks/Radha.png', 'Radha: The Divine Grace', 'Radha.png');

    expect(result).toBe(true);
    expect(globalThis.fetch).toHaveBeenCalledWith('/artworks/Radha.png');
    expect(window.URL.createObjectURL).toHaveBeenCalledWith(mockBlob);
    expect(window.URL.revokeObjectURL).toHaveBeenCalledWith('blob:mock-artwork-url');

    const anchorEl = appendSpy.mock.calls[0][0];
    expect(anchorEl.download).toBe('Radha.png');
    expect(anchorEl.href).toBe('blob:mock-artwork-url');
  });

  it('generates a sanitized fallback filename when originalFilename is omitted', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      blob: () => Promise.resolve(new Blob(['bytes'])),
    });

    const appendSpy = vi.spyOn(document.body, 'appendChild');
    await downloadArtwork('/artworks/LION.jpg', 'The Sovereign Gaze (Lion)');

    const anchorEl = appendSpy.mock.calls[0][0];
    expect(anchorEl.download).toBe('the-sovereign-gaze--lion-.png');
  });

  it('falls back to opening the asset URL when fetch fails', async () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    globalThis.fetch = vi.fn().mockRejectedValue(new Error('Network error'));

    const appendSpy = vi.spyOn(document.body, 'appendChild');
    const result = await downloadArtwork('/artworks/LION.jpg', 'Lion', 'LION.jpg');

    expect(result).toBe(true);
    expect(warnSpy).toHaveBeenCalled();
    const anchorEl = appendSpy.mock.calls[0][0];
    expect(anchorEl.target).toBe('_blank');
    expect(anchorEl.download).toBe('LION.jpg');
  });
});
