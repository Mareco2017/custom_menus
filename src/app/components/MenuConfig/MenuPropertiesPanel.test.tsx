import { render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { MenuPropertiesPanel } from './MenuPropertiesPanel';
import { mockMenuDesignerSystemMenus } from '../../data/mockData';
import { createMenuNodeFromTemplate, findNodeInTree } from '../../lib/menuDesigner';
import type { DesignerNode, DesignerTree } from '../../lib/menuDesigner';

describe('MenuPropertiesPanel', () => {
  it('keeps hook order stable when switching from empty state to a selected menu', () => {
    const onUpdate = vi.fn();
    const selectedNode: DesignerNode = {
      menu_id: 'custom_menu_1',
      menu_type: 'group',
      custom_name_i18n: { 'zh-CN': '新建菜单' },
      custom_icon: null,
      custom_path: null,
      open_mode: null,
      is_visible: true,
      sort_order: 1,
      children: []
    };
    const emptyTree: DesignerTree = { children: [] };
    const populatedTree: DesignerTree = { children: [selectedNode] };

    const { rerender } = render(
      <MenuPropertiesPanel
        systemMenus={[]}
        menuTree={emptyTree}
        selectedNode={null}
        roleOptions={[]}
        pageOptions={[]}
        onUpdate={onUpdate}
      />
    );

    expect(screen.getByText('还没有选中菜单')).toBeInTheDocument();

    expect(() =>
      rerender(
        <MenuPropertiesPanel
          systemMenus={[]}
          menuTree={populatedTree}
          selectedNode={selectedNode}
          roleOptions={[]}
          pageOptions={[]}
          onUpdate={onUpdate}
        />
      )
    ).not.toThrow();

    expect(screen.getByDisplayValue('新建菜单')).toBeInTheDocument();
  });

  it('shows type and binding controls for system menus in edit mode', () => {
    const selectedNode = createMenuNodeFromTemplate(mockMenuDesignerSystemMenus, 'menu_course_create');

    render(
      <MenuPropertiesPanel
        systemMenus={mockMenuDesignerSystemMenus}
        menuTree={{ children: [selectedNode] }}
        selectedNode={selectedNode}
        selectedSystemMenu={mockMenuDesignerSystemMenus.find((menu) => menu.menu_id === 'menu_course_create')}
        roleOptions={[]}
        pageOptions={[]}
        onUpdate={vi.fn()}
      />
    );

    expect(screen.getByLabelText('菜单名称')).toBeInTheDocument();
    expect(screen.getAllByText('菜单图标').length).toBeGreaterThan(0);
    expect(screen.getAllByText('菜单类型').length).toBeGreaterThan(0);
    expect(screen.getByText('关联系统功能')).toBeInTheDocument();
    expect(screen.getAllByText('打开方式').length).toBeGreaterThan(0);
    expect(screen.queryByText('链接地址')).not.toBeInTheDocument();
  });

  it('restores menu type settings for custom groups', () => {
    const onUpdate = vi.fn();
    const customGroup: DesignerNode = {
      menu_id: 'custom_group_1',
      menu_type: 'group',
      custom_name_i18n: { 'zh-CN': '学习中心' },
      custom_icon: 'Folders',
      custom_path: null,
      open_mode: null,
      is_visible: true,
      sort_order: 1,
      children: []
    };

    render(
      <MenuPropertiesPanel
        systemMenus={mockMenuDesignerSystemMenus}
        menuTree={{ children: [customGroup] }}
        selectedNode={customGroup}
        roleOptions={[]}
        pageOptions={[]}
        onUpdate={onUpdate}
      />
    );

    expect(screen.getByLabelText('菜单名称')).toBeInTheDocument();
    expect(screen.getAllByText('菜单图标').length).toBeGreaterThan(0);
    expect(screen.getByLabelText('上级菜单')).toBeInTheDocument();
    expect(screen.getByLabelText('排序')).toBeInTheDocument();
    expect(screen.getAllByText('菜单类型').length).toBeGreaterThan(0);
    expect(screen.getAllByRole('radio', { name: '功能' }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole('radio', { name: '目录' }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole('radio', { name: '链接' }).length).toBeGreaterThan(0);
  });

  it('shows Chinese names instead of menu ids in parent menu options', async () => {
    const trainingRoot = createMenuNodeFromTemplate(mockMenuDesignerSystemMenus, 'menu_training');
    const menuTree: DesignerTree = { children: [trainingRoot] };
    const selectedNode = findNodeInTree(menuTree, 'menu_course_create')?.node as DesignerNode;

    const { container } = render(
      <MenuPropertiesPanel
        systemMenus={mockMenuDesignerSystemMenus}
        menuTree={menuTree}
        selectedNode={selectedNode}
        selectedSystemMenu={mockMenuDesignerSystemMenus.find((menu) => menu.menu_id === selectedNode.menu_id)}
        roleOptions={[]}
        pageOptions={[]}
        onUpdate={vi.fn()}
        onMove={vi.fn()}
      />
    );

    const parentMenuSelect = within(container)
      .getAllByRole('combobox')
      .find((element) => element.getAttribute('id') === 'menu-parent');

    expect(parentMenuSelect).toBeTruthy();
    expect(parentMenuSelect).toHaveTextContent('课程管理');
    expect(parentMenuSelect).not.toHaveTextContent('menu_course_mgmt');
  });
});
