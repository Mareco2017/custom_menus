import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router';

import MenuManagement from './MenuManagement';

describe('MenuManagement', () => {
  it('renders the preset pool editor instead of the placeholder page', async () => {
    const user = userEvent.setup();
    const dataTransfer = {
      dropEffect: 'copy',
      effectAllowed: 'copy',
      setData: () => {},
      getData: () => ''
    };

    const { container } = render(
      <MemoryRouter>
        <MenuManagement />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: '菜单管理' })).toBeInTheDocument();
    expect(screen.queryByText('管理企业预设菜单与展示')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '菜单池' })).toBeInTheDocument();
    expect(screen.getByText('支持拖拽至预设菜单中编排层级和顺序。')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '企业预设菜单' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '新建菜单' })).toBeInTheDocument();
    expect(
      screen.queryByText('设计默认的菜单，支持从可用菜单模块拖拽菜单编排层级和顺序。')
    ).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '菜单属性' })).toBeInTheDocument();
    expect(container.querySelector('[data-testid=\"available-menu-panel\"]')).not.toBeNull();
    expect(screen.queryByText('未纳入可用菜单')).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: '纳入可用菜单' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: '移出可用菜单' })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /文件/ }));
    await user.click(screen.getByRole('button', { name: /文件管理/ }));

    const addedCountBefore = screen.queryAllByText('已添加').length;
    const draggableMenu = screen.getByText('文件上传').closest('[draggable="true"]');
    expect(draggableMenu).not.toBeNull();

    fireEvent.dragStart(draggableMenu!, { dataTransfer });

    const rootEndDropZone = screen.getByText('追加到一级菜单底部');
    fireEvent.dragOver(rootEndDropZone, { dataTransfer });
    fireEvent.drop(rootEndDropZone, { dataTransfer });
    fireEvent.dragEnd(draggableMenu!, { dataTransfer });

    expect(screen.getAllByText('已添加')).toHaveLength(addedCountBefore + 1);
  });

  it('keeps the current width as the default and supports dragging to resize', () => {
    const { container } = render(
      <MemoryRouter>
        <MenuManagement />
      </MemoryRouter>
    );

    const scoped = within(container);
    const availableMenuPanel = scoped.getByTestId('available-menu-panel');
    const resizeHandle = scoped.getByRole('separator', { name: '调整可用菜单宽度' });

    expect(availableMenuPanel).toHaveStyle({ width: '252px' });

    fireEvent.mouseDown(resizeHandle, { clientX: 252 });
    fireEvent.mouseMove(document, { clientX: 320 });
    fireEvent.mouseUp(document);

    expect(availableMenuPanel).toHaveStyle({ width: '320px' });
  });
});
