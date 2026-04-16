import { describe, expect, it } from 'vitest';

import { mockMenuDesignerSystemMenus, mockPlatformMenuPreset } from '../data/mockData';
import { createMenuNodeFromTemplate } from './menuDesigner';
import {
  createSchemeFromPreset,
  filterMenusByPoolIds,
  getTreeMenuIds,
  pruneMenuTreeByPreset,
  removeMenuFromPresetPool
} from './menuPreset';

describe('menuPreset', () => {
  it('filters tenant pool menus by preset ids', () => {
    const poolMenus = filterMenusByPoolIds(
      mockMenuDesignerSystemMenus,
      mockPlatformMenuPreset.pool_menu_ids
    );

    expect(poolMenus.some((menu) => menu.menu_id === 'menu_course_list')).toBe(true);
    expect(poolMenus.some((menu) => menu.menu_id === 'menu_question_create')).toBe(false);
  });

  it('removes a menu from the preset pool and default tree together', () => {
    const nextPreset = removeMenuFromPresetPool(mockPlatformMenuPreset, 'menu_course_list');

    expect(nextPreset.pool_menu_ids).not.toContain('menu_course_list');
    expect(getTreeMenuIds(nextPreset.default_menu_tree)).not.toContain('menu_course_list');
    expect(getTreeMenuIds(mockPlatformMenuPreset.default_menu_tree)).toContain('menu_course_list');
  });

  it('creates tenant schemes from the platform preset default tree', () => {
    const scheme = createSchemeFromPreset({
      schemeId: 'scheme_new',
      tenantId: 'tenant_demo',
      schemeName: '新方案',
      roles: ['admin'],
      priority: 1,
      preset: mockPlatformMenuPreset,
      updatedBy: 'admin'
    });

    expect(scheme.menu_tree).toEqual(mockPlatformMenuPreset.default_menu_tree);
    expect(scheme.menu_tree).not.toBe(mockPlatformMenuPreset.default_menu_tree);
  });

  it('prunes legacy scheme menus outside the current platform preset while keeping custom groups', () => {
    const legacyTree = {
      children: [
        {
          menu_id: 'custom_group_legacy',
          menu_type: 'group' as const,
          custom_name_i18n: { 'zh-CN': '历史分组' },
          custom_icon: 'Folders',
          custom_path: null,
          open_mode: null,
          is_visible: true,
          sort_order: 1,
          children: [
            createMenuNodeFromTemplate(mockMenuDesignerSystemMenus, 'menu_course_mgmt'),
            createMenuNodeFromTemplate(mockMenuDesignerSystemMenus, 'menu_grade_mgmt')
          ]
        }
      ]
    };

    const prunedTree = pruneMenuTreeByPreset(legacyTree, mockPlatformMenuPreset.default_menu_tree);
    const prunedIds = getTreeMenuIds(prunedTree);

    expect(prunedIds).toContain('custom_group_legacy');
    expect(prunedIds).toContain('menu_course_mgmt');
    expect(prunedIds).not.toContain('menu_grade_mgmt');
  });
});
