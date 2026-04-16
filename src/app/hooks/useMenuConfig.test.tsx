import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { getTreeMenuIds } from '../lib/menuPreset';

describe('useMenuConfig', () => {
  beforeEach(() => {
    vi.resetModules();
  });

  it('prunes out-of-scope menus when reopening a saved scheme', async () => {
    const { useMenuConfig } = await import('./useMenuConfig');

    const firstRender = renderHook(() => useMenuConfig('scheme_admin'));

    await act(async () => {
      firstRender.result.current.updateMenuItem('menu_course_list', {
        menu_id: 'menu_grade_mgmt'
      });
      await firstRender.result.current.saveConfig();
    });

    firstRender.unmount();

    const reopened = renderHook(() => useMenuConfig('scheme_admin'));
    const reopenedIds = getTreeMenuIds(reopened.result.current.menuTree);

    expect(reopenedIds).not.toContain('menu_grade_mgmt');
    expect(reopenedIds).toContain('custom_group_training_center');
  });
});
