import React from 'react';
import { render, screen } from '@testing-library/react';
import { act, renderHook } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { MenuConfig } from './MenuConfig';
import { useMenuSchemes } from '../hooks/useMenuConfig';
import { createMemoryRouter, RouterProvider } from 'react-router';

function renderMenuConfig(initialEntry: string) {
  const router = createMemoryRouter(
    [
      {
        path: '/menu-config/:id',
        element: <MenuConfig />
      }
    ],
    {
      initialEntries: [initialEntry]
    }
  );

  return render(<RouterProvider router={router} />);
}

describe('MenuConfig', () => {
  it('renders tenant customization as a trimming-only editor without preset pool', () => {
    renderMenuConfig('/menu-config/scheme_admin?mode=edit');

    expect(screen.getByRole('heading', { name: '管理员方案' })).toBeInTheDocument();
    expect(screen.queryAllByText(/优先级:/)).toHaveLength(0);
    expect(screen.getByRole('button', { name: '恢复预设' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: '预设菜单池' })).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '菜单设计' })).toBeInTheDocument();
    expect(screen.getAllByText('培训中心').length).toBeGreaterThan(0);
    expect(screen.getAllByText('数据中心').length).toBeGreaterThan(0);
  });

  it('shows an empty-state preset loader for newly created schemes', async () => {
    const user = userEvent.setup();
    const { result } = renderHook(() => useMenuSchemes());

    let createdSchemeId = '';
    await act(async () => {
      createdSchemeId = result.current.createScheme('空白方案');
    });

    renderMenuConfig(`/menu-config/${createdSchemeId}?mode=edit`);

    expect(screen.getByRole('heading', { name: '空白方案' })).toBeInTheDocument();
    expect(screen.queryAllByText(/优先级:/)).toHaveLength(0);
    expect(screen.getAllByRole('button', { name: '新建菜单' }).length).toBeGreaterThan(0);
    expect(screen.getByText('当前方案为空，可新建菜单，或载入预设菜单作为初始结构。')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '载入预设菜单' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: '载入预设菜单' }));

    expect(screen.getAllByText('培训中心').length).toBeGreaterThan(0);
    expect(screen.getAllByText('数据中心').length).toBeGreaterThan(0);
  });
});
