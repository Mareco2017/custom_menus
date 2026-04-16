import { useMemo } from 'react';
import type { RenderedMenuItem } from '../types/menu';
import { mockSystemMenus, mockTenantMenuConfig, mockUserPermission } from '../data/mockData';

export function useMenuRenderer() {
  const renderedMenus = useMemo(() => {
    // 获取租户菜单配置
    const tenantConfig = mockTenantMenuConfig;
    
    // 获取用户权限
    const userPermissions = mockUserPermission.features;
    
    // 构建系统菜单映射
    const systemMenuMap = new Map(mockSystemMenus.map(m => [m.menu_id, m]));
    
    /**
     * 递归渲染菜单树
     */
    const renderMenuTree = (nodes: typeof tenantConfig.menu_tree.children): RenderedMenuItem[] => {
      return nodes
        .filter(node => {
          // 检查显隐设置
          if (!node.is_visible) return false;
          
          const systemMenu = systemMenuMap.get(node.menu_id);
          if (!systemMenu) return false;
          
          // 系统级菜单不在这里渲染（单独处理）
          if (systemMenu.is_system) return false;
          
          // 检查权限
          if (systemMenu.feature_id && systemMenu.required_permission) {
            const permissions = userPermissions[systemMenu.feature_id] || [];
            if (!permissions.includes(systemMenu.required_permission)) {
              return false;
            }
          }
          
          return true;
        })
        .map(node => {
          const systemMenu = systemMenuMap.get(node.menu_id)!;
          
          // 使用自定义名称或系统默认名称
          const name = node.custom_name_i18n?.['zh-CN'] || systemMenu.menu_name_i18n['zh-CN'];
          const icon = node.custom_icon || systemMenu.menu_icon;
          
          return {
            id: node.menu_id,
            name,
            icon,
            path: systemMenu.menu_path,
            type: systemMenu.menu_type,
            is_system: systemMenu.is_system,
            permissions: systemMenu.feature_id 
              ? userPermissions[systemMenu.feature_id] 
              : undefined,
            children: renderMenuTree(node.children)
          };
        })
        .sort((a, b) => {
          const nodeA = nodes.find(n => n.menu_id === a.id);
          const nodeB = nodes.find(n => n.menu_id === b.id);
          return (nodeA?.sort_order || 0) - (nodeB?.sort_order || 0);
        });
    };
    
    /**
     * 渲染系统菜单（用于底部固定位置）
     */
    const renderSystemMenuTree = (nodes: typeof tenantConfig.menu_tree.children): RenderedMenuItem[] => {
      return nodes
        .filter(node => {
          if (!node.is_visible) return false;
          const systemMenu = systemMenuMap.get(node.menu_id);
          return systemMenu?.is_system === true;
        })
        .map(node => {
          const systemMenu = systemMenuMap.get(node.menu_id)!;
          const name = node.custom_name_i18n?.['zh-CN'] || systemMenu.menu_name_i18n['zh-CN'];
          const icon = node.custom_icon || systemMenu.menu_icon;
          
          return {
            id: node.menu_id,
            name,
            icon,
            path: systemMenu.menu_path,
            type: systemMenu.menu_type,
            is_system: true,
            permissions: systemMenu.feature_id 
              ? userPermissions[systemMenu.feature_id] 
              : undefined,
            children: renderSystemMenuTree(node.children)
          };
        })
        .sort((a, b) => {
          const nodeA = nodes.find(n => n.menu_id === a.id);
          const nodeB = nodes.find(n => n.menu_id === b.id);
          return (nodeA?.sort_order || 0) - (nodeB?.sort_order || 0);
        });
    };
    
    // 渲染业务菜单（不包含系统菜单）
    const businessMenus = renderMenuTree(tenantConfig.menu_tree.children);
    
    // 渲染系统菜单
    const systemMenus = renderSystemMenuTree(tenantConfig.menu_tree.children);
    
    return { businessMenus, systemMenus };
  }, []);
  
  return { renderedMenus: renderedMenus.businessMenus, systemMenus: renderedMenus.systemMenus };
}
