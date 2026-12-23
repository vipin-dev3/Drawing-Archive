import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../src/App';

describe('App gallery integration', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.className = 'dark';
  });

  it('renders the hero, all 26 artworks, and category counts', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'The Drawing Archive' })).toBeInTheDocument();
    expect(screen.getByText('All Collections')).toBeInTheDocument();
    expect(screen.getAllByText('26').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('Radha: The Divine Grace')).toBeInTheDocument();
    expect(screen.getByText('Itachi Uchiha: Crow & Tsukuyomi')).toBeInTheDocument();
  });

  it('filters artworks by category and live search query', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Divine & Character/i }));
    expect(screen.getByText('Radha: The Divine Grace')).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.queryByText('Itachi Uchiha: Crow & Tsukuyomi')).not.toBeInTheDocument();
    });

    await user.click(screen.getByRole('button', { name: /All Collections/i }));

    const searchInput = screen.getByPlaceholderText('Search drawings by title, tag or medium...');
    await user.type(searchInput, 'Itachi');
    expect(screen.getByText('Itachi Uchiha: Crow & Tsukuyomi')).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.queryByText('Radha: The Divine Grace')).not.toBeInTheDocument();
    });

    await user.clear(searchInput);
    await user.type(searchInput, 'zzzz-no-match');
    expect(screen.getByText(/No drawings found matching "zzzz-no-match"/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Clear' }));
    expect(screen.getByText('Radha: The Divine Grace')).toBeInTheDocument();
  });

  it('switches themes via ThemeSelector and updates document root classes and localStorage', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByTitle('Change Exhibition Gallery Theme (Shortcut: [T])'));
    await user.click(screen.getByRole('button', { name: /Gallery Daylight/i }));

    expect(screen.getByRole('heading', { name: 'The Daylight Pavilion' })).toBeInTheDocument();
    expect(localStorage.getItem('avatar_gallery_theme')).toBe('light');
    expect(document.documentElement.classList.contains('light')).toBe(true);
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });

  it('supports [D] and [T] keyboard shortcuts outside inputs while ignoring typing inside inputs', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Typing 'd' inside search input must not toggle Darkroom
    const searchInput = screen.getByPlaceholderText('Search drawings by title, tag or medium...');
    await user.type(searchInput, 'd');
    expect(screen.queryByText(/DARKROOM SAFELIGHT ACTIVE/i)).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Clear' }));
    searchInput.blur();

    // Pressing 'd' globally enables Darkroom mode
    await user.keyboard('d');
    expect(screen.getByText(/DARKROOM SAFELIGHT ACTIVE/i)).toBeInTheDocument();

    // Pressing 'd' again returns to Atelier Gold
    await user.keyboard('d');
    await waitFor(() => {
      expect(screen.queryByText(/DARKROOM SAFELIGHT ACTIVE/i)).not.toBeInTheDocument();
    });
    expect(screen.getByRole('heading', { name: 'The Drawing Archive' })).toBeInTheDocument();

    // Pressing 't' cycles from atelier -> light
    await user.keyboard('t');
    expect(screen.getByRole('heading', { name: 'The Daylight Pavilion' })).toBeInTheDocument();
  });

  it('opens ArtworkDetailModal on card click and pre-fills CommissionSection on inquire', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByText('Radha: The Divine Grace'));
    const modal = screen.getByRole('button', { name: /Download Full Resolution Artwork/i }).closest('div');
    expect(modal).toBeInTheDocument();
    expect(within(modal.parentElement).getByText(/Request Custom Drawing or Inquire About Piece/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Request Custom Drawing or Inquire About Piece/i }));
    const textarea = screen.getByPlaceholderText(/Describe the subject/i);
    expect(textarea.value).toContain('Radha: The Divine Grace');
  });
});
