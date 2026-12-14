import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

afterEach(() => {
  cleanup();
});

// Browser API shims for jsdom
Object.defineProperty(window, 'scrollTo', {
  value: vi.fn(),
  writable: true,
});

Element.prototype.scrollIntoView = vi.fn();

// Mock canvas-confetti globally so form submission tests don't require a real 2D canvas context
vi.mock('canvas-confetti', () => ({
  default: vi.fn(),
}));
