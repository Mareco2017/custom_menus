import {
  removeNodeFromTree,
  type DesignerNode,
  type DesignerSystemMenu,
  type DesignerTree
} from './menuDesigner';
import type { MenuScheme, PlatformMenuPreset } from '../types/menu';

export function cloneMenuTree(menuTree: DesignerTree): DesignerTree {
  return JSON.parse(JSON.stringify(menuTree));
}

export function clonePlatformMenuPreset(preset: PlatformMenuPreset): PlatformMenuPreset {
  return {
    ...preset,
    pool_menu_ids: [...preset.pool_menu_ids],
    default_menu_tree: cloneMenuTree(preset.default_menu_tree)
  };
}

export function cloneMenuScheme(scheme: MenuScheme): MenuScheme {
  return {
    ...scheme,
    roles: [...scheme.roles],
    menu_tree: cloneMenuTree(scheme.menu_tree)
  };
}

function normalizeTreeNodes(nodes: DesignerNode[]): DesignerNode[] {
  return nodes.map((node, index) => ({
    ...node,
    sort_order: index + 1,
    children: normalizeTreeNodes(node.children as DesignerNode[])
  }));
}

function isCustomGroupNode(node: DesignerNode) {
  return node.menu_id.startsWith('custom_') && (node.menu_type ?? 'group') === 'group';
}

function collectPresetSystemMenuIds(menuTree: DesignerTree): Set<string> {
  const ids = new Set<string>();

  const visit = (nodes: DesignerTree['children']) => {
    nodes.forEach((node) => {
      if (!node.menu_id.startsWith('custom_')) {
        ids.add(node.menu_id);
      }

      visit(node.children);
    });
  };

  visit(menuTree.children);
  return ids;
}

export function pruneMenuTreeByPreset(
  menuTree: DesignerTree,
  presetTree: DesignerTree
): DesignerTree {
  const allowedMenuIds = collectPresetSystemMenuIds(presetTree);
  const sourceTree = cloneMenuTree(menuTree);

  const pruneNodes = (nodes: DesignerNode[]): DesignerNode[] =>
    normalizeTreeNodes(
      nodes.flatMap((node) => {
        const nextChildren = pruneNodes(node.children as DesignerNode[]);

        if (isCustomGroupNode(node)) {
          return [
            {
              ...node,
              children: nextChildren
            }
          ];
        }

        if (!allowedMenuIds.has(node.menu_id)) {
          return [];
        }

        return [
          {
            ...node,
            children: nextChildren
          }
        ];
      })
    );

  return {
    children: pruneNodes(sourceTree.children as DesignerNode[])
  };
}

export function getTreeMenuIds(menuTree: DesignerTree): Set<string> {
  const ids = new Set<string>();

  const visit = (nodes: DesignerTree['children']) => {
    nodes.forEach((node) => {
      ids.add(node.menu_id);
      visit(node.children);
    });
  };

  visit(menuTree.children);
  return ids;
}

export function filterMenusByPoolIds(
  systemMenus: DesignerSystemMenu[],
  poolMenuIds: string[]
): DesignerSystemMenu[] {
  const poolIdSet = new Set(poolMenuIds);

  return systemMenus.filter(
    (menu) => !menu.is_system && (menu.pool_item ?? false) && poolIdSet.has(menu.menu_id)
  );
}

export function getPresetPoolStatus(
  menuId: string,
  poolMenuIds: string[],
  defaultMenuTree: DesignerTree
) {
  if (getTreeMenuIds(defaultMenuTree).has(menuId)) {
    return 'default';
  }

  if (poolMenuIds.includes(menuId)) {
    return 'pool';
  }

  return 'excluded';
}

export function addMenuToPresetPool(
  preset: PlatformMenuPreset,
  menuId: string
): PlatformMenuPreset {
  if (preset.pool_menu_ids.includes(menuId)) {
    return clonePlatformMenuPreset(preset);
  }

  return {
    ...clonePlatformMenuPreset(preset),
    pool_menu_ids: [...preset.pool_menu_ids, menuId]
  };
}

export function removeMenuFromPresetPool(
  preset: PlatformMenuPreset,
  menuId: string
): PlatformMenuPreset {
  return {
    ...clonePlatformMenuPreset(preset),
    pool_menu_ids: preset.pool_menu_ids.filter((id) => id !== menuId),
    default_menu_tree: removeNodeFromTree(preset.default_menu_tree, menuId)
  };
}

interface CreateSchemeFromPresetInput {
  schemeId: string;
  tenantId: string;
  schemeName: string;
  roles: string[];
  priority: number;
  preset: PlatformMenuPreset;
  updatedBy: string;
}

export function createSchemeFromPreset({
  schemeId,
  tenantId,
  schemeName,
  roles,
  priority,
  preset,
  updatedBy
}: CreateSchemeFromPresetInput): MenuScheme {
  return {
    scheme_id: schemeId,
    tenant_id: tenantId,
    scheme_name: schemeName,
    roles,
    priority,
    is_active: true,
    menu_tree: cloneMenuTree(preset.default_menu_tree),
    updated_at: new Date().toISOString(),
    updated_by: updatedBy
  };
}
