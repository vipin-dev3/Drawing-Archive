import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import confetti from 'canvas-confetti';
import CommissionSection from '../src/components/ui/CommissionSection';
import { ARTWORKS_DATA } from '../src/data/artworksData';

describe('CommissionSection', () => {
  it('submits a commission request and renders an AVATAR reference ID', async () => {
    const user = userEvent.setup();
    const onClear = vi.fn();

    render(
      <CommissionSection
        prefilledArtwork={ARTWORKS_DATA[0]}
        onClearPrefilledArtwork={onClear}
        theme="light"
      />,
    );

    const nameInput = screen.getByPlaceholderText('e.g. Liam Foster');
    const emailInput = screen.getByPlaceholderText('liam@example.com');
    const detailsInput = screen.getByPlaceholderText(/Describe the subject/i);

    expect(detailsInput.value).toContain(ARTWORKS_DATA[0].title);

    await user.type(nameInput, 'Elena Vance');
    await user.type(emailInput, 'elena@example.com');
    await user.click(screen.getByRole('button', { name: /Send Commission Request/i }));

    expect(await screen.findByText('Request Received', {}, { timeout: 2500 })).toBeInTheDocument();
    expect(screen.getByText(/AVATAR-\d{6}/)).toBeInTheDocument();
    expect(confetti).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole('button', { name: /Submit Another Request/i }));
    expect(onClear).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: /Send Commission Request/i })).toBeInTheDocument();
  });
});
