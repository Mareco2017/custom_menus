import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { mockMenuDesignerSystemMenus, mockPlatformMenuPreset } from '../../data/mockData';
import { PresetMenuPool } from './PresetMenuPool';

describe('PresetMenuPool', () => {
  it('uses the updated search copy and tighter app spacing', () => {
    const { container } = render(
      <PresetMenuPool
        systemMenus={mockMenuDesignerSystemMenus}
        menuTree={mockPlatformMenuPreset.default_menu_tree}
        onDragStart={vi.fn()}
        onDragEnd={vi.fn()}
      />
    );

    const searchInput = screen.getByPlaceholderText('搜索菜单');
    expect(searchInput.className).toContain('rounded-[10px]');

    const appGroup = screen.getByRole('button', { name: '文件' }).parentElement;
    expect(appGroup).not.toBeNull();
    expect(appGroup?.className).toContain('mb-[10px]');

    expect(container).not.toHaveTextContent('搜索应用或功能...');
  });
});
