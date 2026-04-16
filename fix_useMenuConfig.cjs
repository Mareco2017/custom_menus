const fs = require('fs');

const content = fs.readFileSync('src/app/hooks/useMenuConfig.ts', 'utf8');

const newContent = `import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  buildAvailableMenuGroups,
  buildRolePreview,
  createCustomGroupNode,
  createMenuNodeFromTemplate,
  findNodeInTree,
  insertNodeInTree,
  moveNodeInTree,
  removeNodeFromTree,
  resolveNodeName,
  updateNodeInTree,
  type DesignerNode,
  type DesignerTree,
  type InsertDestination
} from '../lib/menuDesigner';
import {
  mockMenuSchemes,
  mockMenuDesignerPages,
  mockMenuDesignerRoles,
  mockMenuDesignerSystemMenus
} from '../data/mockData';
import type { MenuScheme } from '../types/menu';

function getFirstNodeId(menuTree: DesignerTree) {
  const first = menuTree.children[0];
  return first?.menu_id ?? null;
}

// Global state for schemes (in a real app, this would be an API call)
let currentSchemes = [...mockMenuSchemes];

export function useMenuSchemes() {
  const [schemes, setSchemes] = useState<MenuScheme[]>(currentSchemes);

  const copyScheme = useCallback((schemeId: string, newName: string) => {
    const source = currentSchemes.find((s) => s.scheme_id === schemeId);
    if (!source) return;

    const newScheme: MenuScheme = {
      ...source,
      scheme_id: \`scheme_\${Date.now()}\`,
      scheme_name: newName,
      is_default: false,
      priority: Math.max(...currentSchemes.map((s) => s.priority), 0) + 1,
      menu_tree: JSON.parse(JSON.stringify(source.menu_tree)), // Deep copy
      updated_at: new Date().toISOString(),
    };

    currentSchemes = [...currentSchemes, newScheme];
    setSchemes(currentSchemes);
  }, []);

  const deleteScheme = useCallback((schemeId: string) => {
    currentSchemes = currentSchemes.filter((s) => s.scheme_id !== schemeId);
    setSchemes(currentSchemes);
  }, []);

  const updateSchemeInfo = useCallback((schemeId: string, updates: Partial<MenuScheme>) => {
    currentSchemes = currentSchemes.map((s) => 
      s.scheme_id === schemeId ? { ...s, ...updates, updated_at: new Date().toISOString() } : s
    );
    setSchemes(currentSchemes);
  }, []);

  const createScheme = useCallback((newName: string, roles: string[] = []) => {
    const newScheme: MenuScheme = {
      scheme_id: \`scheme_\${Date.now()}\`,
      tenant_id: 'tenant_demo',
      scheme_name: newName,
      roles,
      priority: Math.max(...currentSchemes.map((s) => s.priority), 0) + 1,
      is_active: true,
      menu_tree: { children: [] },
      updated_at: new Date().toISOString(),
      updated_by: 'admin'
    };
    currentSchemes = [...currentSchemes, newScheme];
    setSchemes(currentSchemes);
    return newScheme.scheme_id;
  }, []);

  return {
    schemes,
    copyScheme,
    deleteScheme,
    updateSchemeInfo,
    createScheme
  };
}

export function useMenuConfig(schemeId?: string) {
  const scheme = useMemo(() => currentSchemes.find(s => s.scheme_id === schemeId) || currentSchemes[0], [schemeId]);
  const defaultTree = scheme.menu_tree;

  const [menuTree, setMenuTree] = useState<DesignerTree>(defaultTree);
  const [selectedMenuId, setSelectedMenuId] = useState<string | null>(getFirstNodeId(defaultTree));
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setMenuTree(scheme.menu_tree);
    setSelectedMenuId(getFirstNodeId(scheme.menu_tree));
  }, [scheme]);

  const selectedNodeLocation = useMemo(
    () => findNodeInTree(menuTree, selectedMenuId),
    [menuTree, selectedMenuId]
  );
  const selectedNode = selectedNodeLocation?.node ?? null;
  const selectedSystemMenu = useMemo(
    () => mockMenuDesignerSystemMenus.find((menu) => menu.menu_id === selectedNode?.menu_id),
    [selectedNode]
  );

  const availableMenuGroups = useMemo(
    () => buildAvailableMenuGroups(mockMenuDesignerSystemMenus, menuTree),
    [menuTree]
  );

  const hasPendingChanges = useMemo(
    () => JSON.stringify(menuTree) !== JSON.stringify(defaultTree),
    [defaultTree, menuTree]
  );

  useEffect(() => {
    if (!selectedMenuId) {
      return;
    }

    const nextSelected = findNodeInTree(menuTree, selectedMenuId);
    if (!nextSelected) {
      setSelectedMenuId(getFirstNodeId(menuTree));
    }
  }, [menuTree, selectedMenuId]);

  const saveConfig = useCallback(async () => {
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    
    // update global schemes list
    if (schemeId) {
       currentSchemes = currentSchemes.map(s => 
         s.scheme_id === schemeId ? { ...s, menu_tree: menuTree, updated_at: new Date().toISOString() } : s
       );
    }

    console.log('Saving menu designer config:', menuTree);
    setIsSaving(false);
  }, [menuTree, schemeId]);

  const restoreHistory = useCallback((snapshot: DesignerTree) => {
    setMenuTree(snapshot);
    setSelectedMenuId(getFirstNodeId(snapshot));
  }, []);

  const restoreDefault = useCallback(() => {
    setMenuTree(defaultTree);
    setSelectedMenuId(getFirstNodeId(defaultTree));
  }, [defaultTree]);

  const selectMenu = useCallback((menuId: string | null) => {
    setSelectedMenuId(menuId);
  }, []);

  const addMenuFromTemplate = useCallback(
    (menuId: string, destination: InsertDestination = { position: 'root-end' }) => {
      const nextNode = createMenuNodeFromTemplate(mockMenuDesignerSystemMenus, menuId);
      setMenuTree((current) => insertNodeInTree(current, nextNode, destination));
      setSelectedMenuId(nextNode.menu_id);
    },
    []
  );

  const addCustomGroup = useCallback((name: any = '新建菜单') => {
    const actualName = typeof name === 'string' ? name : '新建菜单';
    const nextNode = createCustomGroupNode(actualName);
    setMenuTree((current) => insertNodeInTree(current, nextNode, { position: 'root-end' }));
    setSelectedMenuId(nextNode.menu_id);
  }, []);

  const moveMenu = useCallback((nodeId: string, destination: InsertDestination) => {
    setMenuTree((current) => moveNodeInTree(current, nodeId, destination));
    setSelectedMenuId(nodeId);
  }, []);

  const removeMenu = useCallback((nodeId: string) => {
    setMenuTree((current) => removeNodeFromTree(current, nodeId));
  }, []);

  const updateMenuItem = useCallback((menuId: string, updates: Partial<DesignerNode>) => {
    setMenuTree((current) => updateNodeInTree(current, menuId, updates)); 
    if (updates.menu_id && updates.menu_id !== menuId) { 
        setSelectedMenuId(updates.menu_id); 
    }
  }, []);

  const getPreviewMenus = useCallback(
    (roleId: string) => buildRolePreview(menuTree, mockMenuDesignerSystemMenus, mockMenuDesignerRoles, roleId),
    [menuTree]
  );

  return {
    scheme,
    menuTree,
    selectedMenuId,
    selectedNode,
    selectedNodeLocation,
    selectedSystemMenu,
    systemMenus: mockMenuDesignerSystemMenus,
    availableMenuGroups,
    roleOptions: Object.entries(mockMenuDesignerRoles).map(([id, role]) => ({
      id,
      label: role.role_name
    })),
    roles: mockMenuDesignerRoles,
    pageOptions: mockMenuDesignerPages,
    isSaving,
    hasPendingChanges,
    saveConfig,
    restoreHistory,
    restoreDefault,
    selectMenu,
    addMenuFromTemplate,
    addCustomGroup,
    moveMenu,
    removeMenu,
    updateMenuItem,
    getPreviewMenus,
    resolveSelectedName: selectedNode ? resolveNodeName(selectedNode, selectedSystemMenu) : ''
  };
}
`;

fs.writeFileSync('src/app/hooks/useMenuConfig.ts', newContent);
