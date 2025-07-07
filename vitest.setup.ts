/**
 * Vitest setup file for unit tests
 */

// Global React import for Playwright browser environment
import * as React from 'react';
import { afterAll, afterEach, beforeAll, vi } from 'vitest';

(globalThis as any).React = React;

// Global test setup
beforeAll(() => {
  // Mock Node.js process object for browser environment
  if (typeof globalThis.process === 'undefined') {
    globalThis.process = {
      env: {
        NODE_ENV: 'test',
        NEXT_PUBLIC_API_BASE_URL: 'http://localhost:4010',
      },
      cwd: () => '/test',
      platform: 'linux',
    } as any;
  }

  // Ensure global and window are properly defined
  if (typeof window !== 'undefined' && typeof (window as any).global === 'undefined') {
    (window as any).global = globalThis;
  }

  // Setup global mocks
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });

  // Mock IntersectionObserver
  globalThis.IntersectionObserver = class IntersectionObserver {
    root = null;
    rootMargin = '';
    thresholds = [];

    constructor(callback: IntersectionObserverCallback, options?: IntersectionObserverInit) {}
    disconnect() {}
    observe() {}
    unobserve() {}
    takeRecords(): IntersectionObserverEntry[] {
      return [];
    }
  } as any;

  // Mock ResizeObserver
  globalThis.ResizeObserver = class ResizeObserver {
    constructor() {}
    disconnect() {}
    observe() {}
    unobserve() {}
  };
});

// Clean up after each test
afterEach(() => {
  vi.clearAllMocks();
});

afterAll(() => {
  vi.clearAllMocks();
});
