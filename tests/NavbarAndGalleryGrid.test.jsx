import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Navbar from '../src/components/ui/Navbar';
import GalleryGrid from '../src/components/ui/GalleryGrid';
import { ARTWORKS_DATA } from '../src/data/artworksData';
import * as downloadHelper from '../src/utils/downloadHelper';

describe('Navbar & GalleryGrid', () => {
  it('opens mobile menu, selects a theme, and triggers commission callback', async () => {
    const user = userEvent.setup();
    const onSelectTheme = vi.fn();
    const onOpenCommission = vi.fn();

    render(
      <Navbar
        currentTheme="atelier"
        onSelectTheme={onSelectTheme}
        onOpenCommission={onOpenCommission}
      />,
    );

    await user.click(screen.getByLabelText('Toggle menu'));
    expect(screen.getByText('Theme Ambience')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Midnight Sapphire/i }));
    expect(onSelectTheme).toHaveBeenCalledWith('midnight');

    await user.click(screen.getByRole('button', { name: /Request Drawing/i }));
    expect(onOpenCommission).toHaveBeenCalledTimes(1);
  });

  it('triggers Studio Zoom and Quick Download from GalleryGrid cards', async () => {
    const user = userEvent.setup();
    const onInspect = vi.fn();
    const downloadSpy = vi
      .spyOn(downloadHelper, 'downloadArtwork')
      .mockResolvedValue(true);

    const sample = ARTWORKS_DATA.slice(0, 2);
    render(
      <GalleryGrid
        artworks={sample}
        theme="light"
        isDarkroomMode={false}
        onInspectArtwork={onInspect}
      />,
    );

    const img = screen.getByAltText(sample[0].title);
    fireEvent.mouseMove(img.parentElement.parentElement, { clientX: 40, clientY: 50 });
    fireEvent.mouseLeave(img.parentElement.parentElement);

    const zoomButtons = screen.getAllByTitle('Inspect with 3.0x Texture Loupe');
    await user.click(zoomButtons[0]);
    expect(onInspect).toHaveBeenCalledWith(sample[0]);

    const downloadButtons = screen.getAllByTitle('Download Master Resolution scan file');
    await user.click(downloadButtons[0]);
    expect(downloadSpy).toHaveBeenCalledWith(
      sample[0].highResImage,
      sample[0].title,
      sample[0].originalFilename,
    );
  });
});
