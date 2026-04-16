import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

describe('useMenuSchemes', () => {
  beforeEach(() => {
    vi.resetModules();
  });

  it('creates a new scheme with an empty menu tree before loading presets', async () => {
    const { useMenuSchemes } = await import('./useMenuConfig');

    const { result } = renderHook(() => useMenuSchemes());

    let createdSchemeId = '';
    await act(async () => {
      createdSchemeId = result.current.createScheme('空白方案');
    });

    const createdScheme = result.current.schemes.find((scheme) => scheme.scheme_id === createdSchemeId);

    expect(createdScheme).toBeTruthy();
    expect(createdScheme?.menu_tree.children).toEqual([]);
  });
});
