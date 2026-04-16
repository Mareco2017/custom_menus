import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { createMemoryRouter, RouterProvider } from 'react-router';

import { MainLayout } from './MainLayout';

function renderMainLayout(initialEntries: string[] = ['/']) {
  const router = createMemoryRouter(
    [
      {
        path: '/',
        Component: MainLayout,
        children: [
          { index: true, element: <div>首页内容</div> },
          { path: 'system/portal/mobile', element: <div>移动端门户页面</div> },
          { path: 'system/portal/pc', element: <div>PC端门户页面</div> },
          { path: 'menu-config', element: <div>自定义菜单页面</div> },
          { path: 'system/custom-report', element: <div>自定义报表页面</div> },
          { path: 'platform/global-config', element: <div>全局配置页面</div> },
          { path: 'platform/multi-company-config', element: <div>多公司配置页面</div> },
          { path: 'platform/menu-management', element: <div>菜单管理页面</div> },
          { path: 'platform/notification-settings', element: <div>通知设置页面</div> }
        ]
      }
    ],
    { initialEntries }
  );

  return render(<RouterProvider router={router} />);
}

describe('MainLayout', () => {
  it('renders both fixed bottom root menus and shows their trees', async () => {
    const user = userEvent.setup();

    renderMainLayout();

    expect(screen.getByRole('button', { name: '系统设置' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '管理平台' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: '系统设置' }));

    expect(screen.getByText('企业自定义')).toBeInTheDocument();
    expect(screen.getByText('自定义门户')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '自定义菜单' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '自定义报表' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: '管理平台' }));

    expect(screen.getByRole('button', { name: '全局配置' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '全局配置' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '多公司配置' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '菜单管理' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '通知设置' })).toBeInTheDocument();
  });
});
