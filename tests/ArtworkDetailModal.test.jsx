import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ArtworkDetailModal from '../src/components/ui/ArtworkDetailModal';
import { ARTWORKS_DATA } from '../src/data/artworksData';
import * as downloadHelper from '../src/utils/downloadHelper';

describe('ArtworkDetailModal', () => {
  const sampleArtwork = ARTWORKS_DATA[0];

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('renders artwork metadata, zoom controls, tone switcher, and 3x loupe toggle', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    render(
      <ArtworkDetailModal
        artwork={sampleArtwork}
        theme="atelier"
        onClose={onClose}
      />,
    );

    expect(screen.getByText(sampleArtwork.title)).toBeInTheDocument();
    expect(screen.getByText(/100% ZOOM/i)).toBeInTheDocument();

    // Zoom in and reset
    await user.click(screen.getByTitle('Zoom In [+]'));
    expect(screen.getByText(/140% ZOOM/i)).toBeInTheDocument();
    await user.click(screen.getByTitle('Reset Zoom [0]'));
    expect(screen.getByText(/100% ZOOM/i)).toBeInTheDocument();

    // Toggle tone modes
    const toneBtn = screen.getByTitle(/Toggle Tone Mode/i);
    expect(toneBtn).toHaveTextContent('standard');
    await user.click(toneBtn);
    expect(toneBtn).toHaveTextContent('contrast');

    // Toggle 3x loupe
    await user.click(screen.getByTitle(/Toggle 3.0x Texture Magnifier Loupe/i));
    expect(screen.getByText('3.0X TEXTURE INSPECTION')).toBeInTheDocument();

    // Close via Escape
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('triggers high-resolution artwork download', async () => {
    const user = userEvent.setup();
    const downloadSpy = vi
      .spyOn(downloadHelper, 'downloadArtwork')
      .mockResolvedValue(true);

    render(
      <ArtworkDetailModal
        artwork={sampleArtwork}
        theme="light"
        onClose={vi.fn()}
      />,
    );

    await user.click(screen.getByRole('button', { name: /Download Full Resolution Artwork/i }));
    expect(downloadSpy).toHaveBeenCalledWith(
      sampleArtwork.highResImage,
      sampleArtwork.title,
      sampleArtwork.originalFilename,
    );
    expect(await screen.findByText('Original Artwork Downloaded!')).toBeInTheDocument();
  });
});
