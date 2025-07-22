import type { ReactNode } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, renderHook } from 'vitest-browser-react';
import { PropertyIdProvider, usePropertyIdContext, usePropertyIdStore } from './usePropertyIdContext';

// Zustand storeのモック
vi.mock('@/feature/properties/stores/usePropertyIdStore', () => ({
  createPropertyIdStore: vi.fn(() => ({
    getState: vi.fn(() => ({ propertyId: null })),
    setState: vi.fn(),
    subscribe: vi.fn(),
    destroy: vi.fn(),
  })),
}));

describe('usePropertyIdContext', () => {
  const wrapper = ({ children }: { children: ReactNode }) => <PropertyIdProvider>{children}</PropertyIdProvider>;

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should throw error when used outside of provider', () => {
    expect(() => {
      renderHook(() => usePropertyIdContext((state) => state.propertyId));
    }).toThrow('usePropertyIdContext must be used within PropertyIdProvider');
  });

  it('should provide access to store state through selector', () => {
    const mockStore = {
      getState: vi.fn(() => ({ propertyId: 'test-property-id' })),
      setState: vi.fn(),
      subscribe: vi.fn(),
      destroy: vi.fn(),
    };

    const { createPropertyIdStore } = require('@/feature/properties/stores/usePropertyIdStore');
    vi.mocked(createPropertyIdStore).mockReturnValue(mockStore);

    const { result } = renderHook(() => usePropertyIdContext((state) => state.propertyId), { wrapper });

    expect(result.current).toBe('test-property-id');
  });

  it('should allow different selectors', () => {
    const mockStore = {
      getState: vi.fn(() => ({
        propertyId: 'test-property-id',
        setPropertyId: vi.fn(),
        clearPropertyId: vi.fn(),
      })),
      setState: vi.fn(),
      subscribe: vi.fn(),
      destroy: vi.fn(),
    };

    const { createPropertyIdStore } = require('@/feature/properties/stores/usePropertyIdStore');
    vi.mocked(createPropertyIdStore).mockReturnValue(mockStore);

    const { result: propertyIdResult } = renderHook(() => usePropertyIdContext((state) => state.propertyId), {
      wrapper,
    });

    const { result: setPropertyIdResult } = renderHook(() => usePropertyIdContext((state) => state.setPropertyId), {
      wrapper,
    });

    expect(propertyIdResult.current).toBe('test-property-id');
    expect(typeof setPropertyIdResult.current).toBe('function');
  });

  it('should create store only once per provider', () => {
    const { createPropertyIdStore } = require('@/feature/properties/stores/usePropertyIdStore');
    vi.mocked(createPropertyIdStore).mockClear();

    const TestComponent = () => {
      usePropertyIdContext((state) => state.propertyId);
      return null;
    };

    render(
      <PropertyIdProvider>
        <TestComponent />
        <TestComponent />
      </PropertyIdProvider>
    );

    // storeは一度だけ作成される
    expect(createPropertyIdStore).toHaveBeenCalledTimes(1);
  });

  it('should handle complex state objects', () => {
    const mockState = {
      propertyId: 'complex-property-id',
      metadata: { name: 'Test Property', status: 'active' },
      setPropertyId: vi.fn(),
      clearPropertyId: vi.fn(),
    };

    const mockStore = {
      getState: vi.fn(() => mockState),
      setState: vi.fn(),
      subscribe: vi.fn(),
      destroy: vi.fn(),
    };

    const { createPropertyIdStore } = require('@/feature/properties/stores/usePropertyIdStore');
    vi.mocked(createPropertyIdStore).mockReturnValue(mockStore);

    const { result } = renderHook(
      () =>
        usePropertyIdContext((state) => ({
          id: state.propertyId,
          meta: state.metadata,
        })),
      { wrapper }
    );

    expect(result.current).toEqual({
      id: 'complex-property-id',
      meta: { name: 'Test Property', status: 'active' },
    });
  });
});

describe('usePropertyIdStore', () => {
  const wrapper = ({ children }: { children: ReactNode }) => <PropertyIdProvider>{children}</PropertyIdProvider>;

  it('should throw error when used outside of provider', () => {
    expect(() => {
      renderHook(() => usePropertyIdStore());
    }).toThrow('usePropertyIdStore must be used within PropertyIdProvider');
  });

  it('should return the store instance', () => {
    const mockStore = {
      getState: vi.fn(),
      setState: vi.fn(),
      subscribe: vi.fn(),
      destroy: vi.fn(),
    };

    const { createPropertyIdStore } = require('@/feature/properties/stores/usePropertyIdStore');
    vi.mocked(createPropertyIdStore).mockReturnValue(mockStore);

    const { result } = renderHook(() => usePropertyIdStore(), { wrapper });

    expect(result.current).toBe(mockStore);
  });

  it('should provide access to store methods', () => {
    const mockStore = {
      getState: vi.fn(),
      setState: vi.fn(),
      subscribe: vi.fn(),
      destroy: vi.fn(),
    };

    const { createPropertyIdStore } = require('@/feature/properties/stores/usePropertyIdStore');
    vi.mocked(createPropertyIdStore).mockReturnValue(mockStore);

    const { result } = renderHook(() => usePropertyIdStore(), { wrapper });

    expect(result.current.getState).toBe(mockStore.getState);
    expect(result.current.setState).toBe(mockStore.setState);
    expect(result.current.subscribe).toBe(mockStore.subscribe);
    expect(result.current.destroy).toBe(mockStore.destroy);
  });
});
