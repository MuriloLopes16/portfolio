import { describe, it, expect } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useNoIndex } from '../useNoIndex';

describe('useNoIndex hook', () => {
  it('adds <meta name="robots" content="noindex, nofollow"> to document.head and removes it on unmount', () => {
    // Garante que não existe tag antes
    const existing = document.querySelector('meta[name="robots"]');
    if (existing) existing.remove();

    const { unmount } = renderHook(() => useNoIndex());

    const meta = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
    expect(meta).not.toBeNull();
    expect(meta?.getAttribute('content')).toBe('noindex, nofollow');

    unmount();

    const metaAfter = document.querySelector('meta[name="robots"]');
    expect(metaAfter).toBeNull();
  });
});
