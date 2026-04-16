import { useCallback, useEffect, useMemo, useState } from 'react';

import { buildRolePreview } from '../lib/menuDesigner';
import {
  addMenuToPresetPool,
  cloneMenuScheme,
  clonePlatformMenuPreset,
  getTreeMenuIds,
  pruneMenuTreeByPreset,
  removeMenuFromPresetPool
} from '../lib/menuPreset';
import {
  mockMenuSchemes,
  mockMenuDesignerPages,
  mockMenuDesignerRoles,
  mockMenuDesignerSystemMenus,
  mockPlatformMenuPreset
} from '../data/mockData';
import type { MenuScheme } from '../types/menu';
import { useMenuDesignerState } from './useMenuDesignerState';

let currentSchemes = mockMenuSchemes.map(cloneMenuScheme);
let currentPlatformPreset = clonePlatformMenuPreset(mockPlatformMenuPreset);

function publishSchemes(nextSchemes: MenuScheme[]) {
  currentSchemes = nextSchemes.map(cloneMenuScheme);
  return currentSchemes.map(cloneMenuScheme);
}

function roleOptions() {
  return Object.entries(mockMenuDesignerRoles).map(([id, role]) => ({
    id,
    label: role.role_name
  }));
}

function createEmptyMenuTree() {
  return {
    children: []
  };
}

export function useMenuSchemes() {
  const [schemes, setSchemes] = useState<MenuScheme[]>(() => currentSchemes.map(cloneMenuScheme));

  const copyScheme = useCallback((schemeId: string, newName: string, roles?: string[], priority?: number) => {
    const source = currentSchemes.find((scheme) => scheme.scheme_id === schemeId);
    if (!source) {
      return;
    }

    const nextScheme: MenuScheme = {
      ...cloneMenuScheme(source),
      scheme_id: `scheme_${Date.now()}`,
      scheme_name: newName,
      roles: roles ?? source.roles,
      priority:
        priority !== undefined
          ? priority
          : Math.max(...currentSchemes.map((scheme) => scheme.priority), 0) + 1,
      updated_at: new Date().toISOString(),
      updated_by: 'admin'
    };

    setSchemes(publishSchemes([...currentSchemes, nextScheme]));
  }, []);

  const deleteScheme = useCallback((schemeId: string) => {
    setSchemes(publishSchemes(currentSchemes.filter((scheme) => scheme.scheme_id !== schemeId)));
  }, []);

  const updateSchemeInfo = useCallback((schemeId: string, updates: Partial<MenuScheme>) => {
    setSchemes(
      publishSchemes(
        currentSchemes.map((scheme) =>
          scheme.scheme_id === schemeId
            ? {
                ...scheme,
                ...updates,
                updated_at: new Date().toISOString()
              }
            : scheme
        )
      )
    );
  }, []);

  const createScheme = useCallback((newName: string, roles: string[] = [], priority?: number) => {
    const nextScheme: MenuScheme = {
      scheme_id: `scheme_${Date.now()}`,
      tenant_id: 'tenant_demo',
      scheme_name: newName,
      roles,
      priority:
        priority !== undefined
          ? priority
          : Math.max(...currentSchemes.map((scheme) => scheme.priority), 0) + 1,
      is_active: true,
      menu_tree: createEmptyMenuTree(),
      updated_at: new Date().toISOString(),
      updated_by: 'admin'
    };

    setSchemes(publishSchemes([...currentSchemes, nextScheme]));
    return nextScheme.scheme_id;
  }, []);

  return {
    schemes,
    copyScheme,
    deleteScheme,
    updateSchemeInfo,
    createScheme
  };
}

export function usePlatformMenuPreset() {
  const sourcePreset = currentPlatformPreset;
  const [poolMenuIds, setPoolMenuIds] = useState<string[]>(() => [...sourcePreset.pool_menu_ids]);
  const [isSaving, setIsSaving] = useState(false);
  const designer = useMenuDesignerState({
    initialTree: sourcePreset.default_menu_tree,
    systemMenus: mockMenuDesignerSystemMenus
  });

  useEffect(() => {
    setPoolMenuIds([...sourcePreset.pool_menu_ids]);
  }, [sourcePreset]);

  const hasPendingChanges = useMemo(
    () =>
      JSON.stringify(designer.menuTree) !== JSON.stringify(sourcePreset.default_menu_tree) ||
      JSON.stringify(poolMenuIds) !== JSON.stringify(sourcePreset.pool_menu_ids),
    [designer.menuTree, poolMenuIds, sourcePreset]
  );

  const includeMenuInPool = useCallback(
    (menuId: string) => {
      const nextPreset = addMenuToPresetPool(
        {
          ...sourcePreset,
          pool_menu_ids: poolMenuIds,
          default_menu_tree: designer.menuTree
        },
        menuId
      );

      setPoolMenuIds(nextPreset.pool_menu_ids);
    },
    [designer.menuTree, poolMenuIds, sourcePreset]
  );

  const removeMenuFromPool = useCallback(
    (menuId: string) => {
      const nextPreset = removeMenuFromPresetPool(
        {
          ...sourcePreset,
          pool_menu_ids: poolMenuIds,
          default_menu_tree: designer.menuTree
        },
        menuId
      );

      const nextSelectedId =
        designer.selectedMenuId && getTreeMenuIds(nextPreset.default_menu_tree).has(designer.selectedMenuId)
          ? designer.selectedMenuId
          : undefined;

      setPoolMenuIds(nextPreset.pool_menu_ids);
      designer.replaceMenuTree(nextPreset.default_menu_tree, nextSelectedId);
    },
    [designer, poolMenuIds, sourcePreset]
  );

  const restoreSavedPreset = useCallback(() => {
    setPoolMenuIds([...sourcePreset.pool_menu_ids]);
    designer.replaceMenuTree(sourcePreset.default_menu_tree);
  }, [designer, sourcePreset]);

  const saveConfig = useCallback(async () => {
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 800));

    currentPlatformPreset = clonePlatformMenuPreset({
      pool_menu_ids: poolMenuIds,
      default_menu_tree: designer.menuTree,
      updated_at: new Date().toISOString(),
      updated_by: 'platform_admin'
    });

    setIsSaving(false);
  }, [designer.menuTree, poolMenuIds]);

  return {
    ...designer,
    poolMenuIds,
    systemMenus: mockMenuDesignerSystemMenus,
    pageOptions: mockMenuDesignerPages,
    roleOptions: roleOptions(),
    roles: mockMenuDesignerRoles,
    isSaving,
    hasPendingChanges,
    includeMenuInPool,
    removeMenuFromPool,
    restoreSavedPreset,
    saveConfig
  };
}

export function useMenuConfig(schemeId?: string) {
  const scheme = schemeId ? currentSchemes.find((item) => item.scheme_id === schemeId) ?? null : null;
  const preset = currentPlatformPreset;
  const defaultTree = useMemo(
    () =>
      pruneMenuTreeByPreset(
        scheme?.menu_tree ?? preset.default_menu_tree,
        preset.default_menu_tree
      ),
    [preset.default_menu_tree, scheme?.menu_tree]
  );
  const [isSaving, setIsSaving] = useState(false);
  const designer = useMenuDesignerState({
    initialTree: defaultTree,
    systemMenus: mockMenuDesignerSystemMenus
  });

  const hasPendingChanges = useMemo(
    () => JSON.stringify(designer.menuTree) !== JSON.stringify(defaultTree),
    [defaultTree, designer.menuTree]
  );

  const saveConfig = useCallback(async () => {
    if (!scheme) {
      return;
    }

    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 800));

    const nextMenuTree = pruneMenuTreeByPreset(designer.menuTree, preset.default_menu_tree);

    currentSchemes = currentSchemes.map((item) =>
      item.scheme_id === scheme.scheme_id
        ? {
            ...item,
            menu_tree: nextMenuTree,
            updated_at: new Date().toISOString(),
            updated_by: 'admin'
          }
        : item
    );

    setIsSaving(false);
  }, [designer.menuTree, preset.default_menu_tree, scheme]);

  const restoreHistory = useCallback(
    (snapshot: typeof designer.menuTree) => {
      designer.replaceMenuTree(snapshot);
    },
    [designer]
  );

  const restorePreset = useCallback(() => {
    designer.replaceMenuTree(preset.default_menu_tree);
  }, [designer, preset]);

  const getPreviewMenus = useCallback(
    (roleId: string) =>
      buildRolePreview(designer.menuTree, mockMenuDesignerSystemMenus, mockMenuDesignerRoles, roleId),
    [designer.menuTree]
  );

  return {
    scheme,
    menuTree: designer.menuTree,
    selectedMenuId: designer.selectedMenuId,
    selectedNode: designer.selectedNode,
    selectedNodeLocation: designer.selectedNodeLocation,
    selectedSystemMenu: designer.selectedSystemMenu,
    systemMenus: mockMenuDesignerSystemMenus,
    roleOptions: roleOptions(),
    roles: mockMenuDesignerRoles,
    pageOptions: mockMenuDesignerPages,
    isSaving,
    hasPendingChanges,
    saveConfig,
    restoreHistory,
    restorePreset,
    selectMenu: designer.selectMenu,
    addCustomGroup: designer.addCustomGroup,
    moveMenu: designer.moveMenu,
    removeMenu: designer.removeMenu,
    updateMenuItem: designer.updateMenuItem,
    getPreviewMenus,
    resolveSelectedName: designer.resolveSelectedName
  };
}
