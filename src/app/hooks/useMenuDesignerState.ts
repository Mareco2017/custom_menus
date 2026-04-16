import { useCallback, useEffect, useMemo, useState } from 'react';

import {
  createCustomGroupNode,
  createMenuNodeFromTemplate,
  findNodeInTree,
  insertNodeInTree,
  moveNodeInTree,
  removeNodeFromTree,
  resolveNodeName,
  updateNodeInTree,
  type DesignerNode,
  type DesignerSystemMenu,
  type DesignerTree,
  type InsertDestination
} from '../lib/menuDesigner';
import { cloneMenuTree } from '../lib/menuPreset';

function getFirstNodeId(menuTree: DesignerTree) {
  const first = menuTree.children[0];
  return first?.menu_id ?? null;
}

interface UseMenuDesignerStateOptions {
  initialTree: DesignerTree;
  systemMenus: DesignerSystemMenu[];
}

export function useMenuDesignerState({
  initialTree,
  systemMenus
}: UseMenuDesignerStateOptions) {
  const [menuTree, setMenuTree] = useState<DesignerTree>(() => cloneMenuTree(initialTree));
  const [selectedMenuId, setSelectedMenuId] = useState<string | null>(() => getFirstNodeId(initialTree));

  useEffect(() => {
    const nextTree = cloneMenuTree(initialTree);
    setMenuTree(nextTree);
    setSelectedMenuId(getFirstNodeId(nextTree));
  }, [initialTree]);

  const selectedNodeLocation = useMemo(
    () => findNodeInTree(menuTree, selectedMenuId),
    [menuTree, selectedMenuId]
  );
  const selectedNode = selectedNodeLocation?.node ?? null;
  const selectedSystemMenu = useMemo(
    () => systemMenus.find((menu) => menu.menu_id === selectedNode?.menu_id),
    [systemMenus, selectedNode]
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

  const replaceMenuTree = useCallback((nextTree: DesignerTree, nextSelectedId?: string | null) => {
    const clonedTree = cloneMenuTree(nextTree);
    setMenuTree(clonedTree);
    setSelectedMenuId(
      nextSelectedId === undefined ? getFirstNodeId(clonedTree) : nextSelectedId
    );
  }, []);

  const selectMenu = useCallback((menuId: string | null) => {
    setSelectedMenuId(menuId);
  }, []);

  const addMenuFromTemplate = useCallback(
    (menuId: string, destination: InsertDestination = { position: 'root-end' }) => {
      const nextNode = createMenuNodeFromTemplate(systemMenus, menuId);
      setMenuTree((current) => insertNodeInTree(current, nextNode, destination));
      setSelectedMenuId(nextNode.menu_id);
    },
    [systemMenus]
  );

  const addCustomGroup = useCallback((name: string = '新建菜单') => {
    const nextNode = createCustomGroupNode(name);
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

  return {
    menuTree,
    selectedMenuId,
    selectedNode,
    selectedNodeLocation,
    selectedSystemMenu,
    replaceMenuTree,
    selectMenu,
    addMenuFromTemplate,
    addCustomGroup,
    moveMenu,
    removeMenu,
    updateMenuItem,
    resolveSelectedName: selectedNode ? resolveNodeName(selectedNode, selectedSystemMenu) : ''
  };
}
