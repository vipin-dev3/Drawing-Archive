import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import StudioAudio from '../src/components/ui/StudioAudio';
import Footer from '../src/components/ui/Footer';

describe('StudioAudio & Footer', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('toggles procedural Web Audio synthesizer playback state', async () => {
    const user = userEvent.setup();
    const resumeMock = vi.fn();
    const suspendMock = vi.fn();

    class MockAudioContext {
      constructor() {
        this.state = 'suspended';
        this.currentTime = 0;
        this.sampleRate = 44100;
        this.destination = {};
      }
      resume = () => {
        this.state = 'running';
        return resumeMock();
      };
      suspend = () => {
        this.state = 'suspended';
        return suspendMock();
      };
      close = vi.fn(() => Promise.resolve());
      createGain() {
        return {
          gain: {
            setValueAtTime: vi.fn(),
            exponentialRampToValueAtTime: vi.fn(),
          },
          connect: vi.fn(),
        };
      }
      createOscillator() {
        return {
          type: 'sine',
          frequency: { setValueAtTime: vi.fn() },
          connect: vi.fn(),
          start: vi.fn(),
        };
      }
      createBuffer() {
        return { getChannelData: () => new Float32Array(128) };
      }
      createBufferSource() {
        return { buffer: null, connect: vi.fn(), start: vi.fn(), stop: vi.fn() };
      }
      createBiquadFilter() {
        return {
          type: 'bandpass',
          frequency: { setValueAtTime: vi.fn() },
          Q: { setValueAtTime: vi.fn() },
          connect: vi.fn(),
        };
      }
    }

    window.AudioContext = MockAudioContext;

    render(<StudioAudio isLight />);
    const toggleBtn = screen.getByRole('button', { name: 'Studio Sound' });
    await user.click(toggleBtn);
    expect(screen.getByRole('button', { name: /Studio Sound: ON/i })).toBeInTheDocument();
    expect(resumeMock).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole('button', { name: /Studio Sound: ON/i }));
    expect(screen.getByRole('button', { name: 'Studio Sound' })).toBeInTheDocument();
    expect(suspendMock).toHaveBeenCalledTimes(1);
  });

  it('submits the Collector Gazette newsletter form and scrolls to top', async () => {
    const user = userEvent.setup();
    render(<Footer theme="light" />);

    await user.type(screen.getByPlaceholderText('collector@domain.com'), 'curator@museum.org');
    await user.click(screen.getByRole('button', { name: 'Join' }));
    expect(screen.getByText('You have been added to the private registry.')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Return to Top/i }));
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
  });
});
