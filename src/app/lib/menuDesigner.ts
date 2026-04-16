import type { MenuTreeNode, TenantMenuConfig, SystemMenu, I18nText, RenderedMenuItem } from '../types/menu';

export type DesignerTree = TenantMenuConfig['menu_tree'];
export type DesignerNode = MenuTreeNode & {
  visible_role_ids?: string[] | null;
  notes?: string | null;
};

export type DesignerSystemMenu = SystemMenu & {
  application_name?: string;
  pool_item?: boolean;
  release_tag?: string;
  page_title?: string;
};

export type InsertPosition = 'before' | 'after' | 'inside' | 'root-start' | 'root-end';

export interface InsertDestination {
  targetId?: string;
  position: InsertPosition;
}

export interface RolePreviewDefinition {
  role_name: string;
  permissions: Record<string, string[]>;
}

export interface AvailableMenuGroupItem {
  menu_id: string;
  menu_name: string;
  menu_name_i18n: I18nText;
  menu_type: SystemMenu['menu_type'];
  menu_icon: string;
  feature_id?: string;
  menu_path?: string;
  is_added: boolean;
  release_tag?: string;
  application_name?: string;
}

export interface AvailableMenuGroup {
  id: string;
  label: string;
  items: AvailableMenuGroupItem[];
}

export interface MenuNodeLocation {
  node: DesignerNode;
  parentId?: string;
  level: number;
}

function sortByOrder<T extends { default_sort_order?: number; sort_order?: number }>(items: T[]): T[] {
  return [...items].sort((left, right) => {
    const leftOrder = left.sort_order ?? left.default_sort_order ?? 0;
    const rightOrder = right.sort_order ?? right.default_sort_order ?? 0;
    return leftOrder - rightOrder;
  });
}

function cloneNode<T extends DesignerNode>(node: T): T {
  return {
    ...node,
    children: node.children.map((child) => cloneNode(child as DesignerNode))
  } as T;
}

function normalizeNodes<T extends DesignerNode>(nodes: T[]): T[] {
  return nodes.map((node, index) => ({
    ...node,
    sort_order: index + 1,
    children: normalizeNodes(node.children as T[])
  })) as T[];
}

function collectMenuIds(nodes: MenuTreeNode[], bucket: Set<string>) {
  nodes.forEach((node) => {
    bucket.add(node.menu_id);
    collectMenuIds(node.children, bucket);
  });
}

function getSystemMenuMap(systemMenus: DesignerSystemMenu[]) {
  return new Map(systemMenus.map((menu) => [menu.menu_id, menu]));
}

function getChildrenMap(systemMenus: DesignerSystemMenu[]) {
  const map = new Map<string, DesignerSystemMenu[]>();

  systemMenus.forEach((menu) => {
    if (!menu.parent_menu_id) {
      return;
    }

    const siblings = map.get(menu.parent_menu_id) ?? [];
    siblings.push(menu);
    map.set(menu.parent_menu_id, siblings);
  });

  return map;
}

function buildTemplateNode(
  systemMenu: DesignerSystemMenu,
  childrenMap: Map<string, DesignerSystemMenu[]>
): DesignerNode {
  const children = sortByOrder(childrenMap.get(systemMenu.menu_id) ?? []).map((child) =>
    buildTemplateNode(child, childrenMap)
  );

  return {
    menu_id: systemMenu.menu_id,
    menu_type: systemMenu.menu_type,
    custom_name_i18n: null,
    custom_icon: null,
    custom_path: null,
    is_visible: true,
    sort_order: systemMenu.default_sort_order,
    visible_role_ids: null,
    children
  };
}

function insertIntoNodes<T extends DesignerNode>(
  nodes: T[],
  newNode: T,
  destination: InsertDestination
): T[] {
  if (destination.position === 'root-start') {
    return normalizeNodes([newNode, ...nodes]);
  }

  if (destination.position === 'root-end' || !destination.targetId) {
    return normalizeNodes([...nodes, newNode]);
  }

  const insertRecursively = (
    currentNodes: T[]
  ): { nodes: T[]; inserted: boolean } => {
    const nextNodes: T[] = [];
    let inserted = false;

    currentNodes.forEach((node) => {
      if (!inserted && node.menu_id === destination.targetId && destination.position === 'before') {
        nextNodes.push(cloneNode(newNode));
        inserted = true;
      }

      if (!inserted && node.menu_id === destination.targetId && destination.position === 'inside') {
        nextNodes.push({
          ...cloneNode(node),
          children: normalizeNodes([...(node.children as T[]), cloneNode(newNode)])
        });
        inserted = true;
      } else if (node.children.length) {
        const childResult = insertRecursively(node.children as T[]);
        nextNodes.push({
          ...cloneNode(node),
          children: childResult.nodes
        });
        inserted = inserted || childResult.inserted;
      } else {
        nextNodes.push(cloneNode(node));
      }

      if (!inserted && node.menu_id === destination.targetId && destination.position === 'after') {
        nextNodes.push(cloneNode(newNode));
        inserted = true;
      }
    });

    return {
      nodes: normalizeNodes(nextNodes),
      inserted
    };
  };

  return insertRecursively(nodes).nodes;
}

function removeNode(nodes: DesignerNode[], nodeId: string): { removed: DesignerNode | null; nodes: DesignerNode[] } {
  let removed: DesignerNode | null = null;

  const nextNodes = nodes
    .filter((node) => {
      if (node.menu_id === nodeId) {
        removed = cloneNode(node);
        return false;
      }
      return true;
    })
    .map((node) => {
      if (!node.children.length) {
        return cloneNode(node);
      }

      const result = removeNode(node.children as DesignerNode[], nodeId);
      if (result.removed) {
        removed = result.removed;
      }

      return {
        ...cloneNode(node),
        children: result.nodes
      };
    });

  return {
    removed,
    nodes: normalizeNodes(nextNodes)
  };
}

export function buildAvailableMenuGroups(
  systemMenus: DesignerSystemMenu[],
  menuTree: DesignerTree
): AvailableMenuGroup[] {
  const addedMenuIds = new Set<string>();
  collectMenuIds(menuTree.children, addedMenuIds);

  const poolItems = sortByOrder(
    systemMenus.filter((menu) => !menu.is_system && (menu.pool_item ?? false))
  );

  const groups = new Map<string, AvailableMenuGroup>();

  poolItems.forEach((menu) => {
    const label = menu.application_name ?? '其他功能';
    const group = groups.get(label) ?? {
      id: label,
      label,
      items: []
    };

    group.items.push({
      menu_id: menu.menu_id,
      menu_name: menu.menu_name,
      menu_name_i18n: menu.menu_name_i18n,
      menu_type: menu.menu_type,
      menu_icon: menu.menu_icon,
      feature_id: menu.feature_id,
      menu_path: menu.menu_path,
      is_added: addedMenuIds.has(menu.menu_id),
      release_tag: menu.release_tag,
      application_name: menu.application_name
    });

    groups.set(label, group);
  });

  return Array.from(groups.values()).map((group) => ({
    ...group,
    items: sortByOrder(group.items.map((item) => ({ ...item })))
  }));
}

export function createMenuNodeFromTemplate(
  systemMenus: DesignerSystemMenu[],
  menuId: string
): DesignerNode {
  const systemMenu = systemMenus.find((menu) => menu.menu_id === menuId);

  if (!systemMenu) {
    throw new Error(`Unknown menu template: ${menuId}`);
  }

  return buildTemplateNode(systemMenu, getChildrenMap(systemMenus));
}

export function createCustomGroupNode(name: string, icon = 'Folders'): DesignerNode {
  return {
    menu_id: `custom_group_${Date.now()}`,
    menu_type: 'group',
    custom_name_i18n: { 'zh-CN': name },
    custom_icon: icon,
    custom_path: null,
    is_visible: true,
    sort_order: 999,
    visible_role_ids: null,
    children: []
  };
}

export function findNodeInTree(
  menuTree: DesignerTree,
  nodeId?: string | null,
  level = 0,
  parentId?: string
): MenuNodeLocation | null {
  if (!nodeId) {
    return null;
  }

  const visit = (
    nodes: DesignerNode[],
    currentLevel: number,
    currentParentId?: string
  ): MenuNodeLocation | null => {
    for (const node of nodes) {
      if (node.menu_id === nodeId) {
        return {
          node,
          parentId: currentParentId,
          level: currentLevel
        };
      }

      const found = visit(node.children as DesignerNode[], currentLevel + 1, node.menu_id);
      if (found) {
        return found;
      }
    }

    return null;
  };

  return visit(menuTree.children as DesignerNode[], level, parentId);
}

export function flattenTree(
  menuTree: DesignerTree
): Array<MenuNodeLocation & { name: string }> {
  const rows: Array<MenuNodeLocation & { name: string }> = [];

  const visit = (nodes: DesignerNode[], level: number, parentId?: string) => {
    sortByOrder(nodes).forEach((node) => {
      rows.push({
        node,
        parentId,
        level,
        name: node.custom_name_i18n?.['zh-CN'] ?? node.menu_id
      });
      visit(node.children as DesignerNode[], level + 1, node.menu_id);
    });
  };

  visit(menuTree.children as DesignerNode[], 0);
  return rows;
}

export function isDescendantNode(
  menuTree: DesignerTree,
  sourceId: string,
  targetId?: string
): boolean {
  if (!targetId) {
    return false;
  }

  const source = findNodeInTree(menuTree, sourceId);
  if (!source) {
    return false;
  }

  const visit = (nodes: DesignerNode[]): boolean =>
    nodes.some((node) => {
      if (node.menu_id === targetId) {
        return true;
      }

      return visit(node.children as DesignerNode[]);
    });

  return visit(source.node.children as DesignerNode[]);
}

export function resolveNodeName(
  node: DesignerNode,
  systemMenu?: DesignerSystemMenu
) {
  return node.custom_name_i18n?.['zh-CN'] ?? systemMenu?.menu_name_i18n['zh-CN'] ?? '未命名菜单';
}

export function insertNodeInTree(
  menuTree: DesignerTree,
  node: DesignerNode,
  destination: InsertDestination
): DesignerTree {
  return {
    children: insertIntoNodes(
      menuTree.children.map((item) => cloneNode(item as DesignerNode)),
      cloneNode(node),
      destination
    )
  };
}

export function moveNodeInTree(
  menuTree: DesignerTree,
  nodeId: string,
  destination: InsertDestination
): DesignerTree {
  const { removed, nodes } = removeNode(menuTree.children as DesignerNode[], nodeId);

  if (!removed) {
    return {
      children: normalizeNodes(menuTree.children.map((node) => cloneNode(node as DesignerNode)))
    };
  }

  return {
    children: insertIntoNodes(nodes, removed, destination)
  };
}

export function removeNodeFromTree(menuTree: DesignerTree, nodeId: string): DesignerTree {
  return {
    children: removeNode(menuTree.children as DesignerNode[], nodeId).nodes
  };
}

export function updateNodeInTree(
  menuTree: DesignerTree,
  nodeId: string,
  updates: Partial<DesignerNode>
): DesignerTree {
  const updateNodes = (nodes: DesignerNode[]): DesignerNode[] =>
    normalizeNodes(
      nodes.map((node) => {
        if (node.menu_id === nodeId) {
          return {
            ...cloneNode(node),
            ...updates,
            children: updates.children ? updates.children : cloneNode(node).children
          };
        }

        if (!node.children.length) {
          return cloneNode(node);
        }

        return {
          ...cloneNode(node),
          children: updateNodes(node.children as DesignerNode[])
        };
      })
    );

  return {
    children: updateNodes(menuTree.children as DesignerNode[])
  };
}

function canRoleAccessNode(
  node: DesignerNode,
  systemMenu: DesignerSystemMenu | undefined,
  role: RolePreviewDefinition | undefined,
  roleId: string
) {
  if (!node.is_visible) {
    return false;
  }

  if (node.visible_role_ids?.length && !node.visible_role_ids.includes(roleId)) {
    return false;
  }

  if (!systemMenu || !systemMenu.feature_id || !systemMenu.required_permission) {
    return true;
  }

  const permissions = role?.permissions[systemMenu.feature_id] ?? [];
  return permissions.includes(systemMenu.required_permission);
}

export function buildRolePreview(
  menuTree: DesignerTree,
  systemMenus: DesignerSystemMenu[],
  roles: Record<string, RolePreviewDefinition>,
  roleId: string
): RenderedMenuItem[] {
  const systemMenuMap = getSystemMenuMap(systemMenus);
  const role = roles[roleId];

  const renderNodes = (nodes: DesignerNode[]): RenderedMenuItem[] =>
    sortByOrder(nodes)
      .map((node) => {
        const systemMenu = systemMenuMap.get(node.menu_id);

        if (!canRoleAccessNode(node, systemMenu, role, roleId)) {
          return null;
        }

        const children = renderNodes(node.children as DesignerNode[]);

        if (systemMenu?.menu_type === 'function' && children.length > 0) {
          return null;
        }

        if ((node.menu_type ?? systemMenu?.menu_type) === 'group' && children.length === 0) {
          return null;
        }

        const name =
          node.custom_name_i18n?.['zh-CN'] ??
          systemMenu?.menu_name_i18n['zh-CN'] ??
          '未命名菜单';

        const icon = node.custom_icon ?? systemMenu?.menu_icon ?? 'Folder';

        return {
          id: node.menu_id,
          name,
          icon,
          path: node.custom_path ?? systemMenu?.menu_path,
          type: (node.menu_type ?? systemMenu?.menu_type ?? 'group'),
          open_mode: node.open_mode ?? 'self',
          is_system: systemMenu?.is_system,
          permissions: systemMenu?.feature_id ? role?.permissions[systemMenu.feature_id] : undefined,
          children
        } satisfies RenderedMenuItem;
      })
      .filter((item): item is RenderedMenuItem => item !== null);

  return renderNodes(menuTree.children as DesignerNode[]);
}
