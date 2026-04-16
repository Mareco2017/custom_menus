// 菜单类型定义

export type MenuType = 'function' | 'link' | 'group';

export interface I18nText {
  'zh-CN': string;
  'en-US'?: string;
  'zh-TW'?: string;
  'ja-JP'?: string;
  'vi-VN'?: string;
  'th-TH'?: string;
}

// 系统菜单定义（平台层）
export interface SystemMenu {
  menu_id: string;
  feature_id?: string;
  menu_name: string;
  menu_name_i18n: I18nText;
  menu_type: MenuType;
  menu_path?: string;
  menu_icon?: string;
  is_system: boolean;
  required_permission?: string;
  parent_menu_id?: string;
  default_sort_order: number;
}

// 租户菜单树节点
export interface MenuTreeNode {
  menu_id: string;
  menu_type?: MenuType;
  custom_name_i18n?: I18nText | null;
  custom_icon?: string | null;
  custom_path?: string | null;
  open_mode?: 'self' | 'blank' | null;
  is_visible: boolean;
  sort_order: number;
  children: MenuTreeNode[];
}

// 租户菜单配置
export interface TenantMenuConfig {
  tenant_id: string;
  menu_tree: {
    children: MenuTreeNode[];
  };
  updated_at: string;
  updated_by: string;
}

// 平台租户预设菜单配置
export interface PlatformMenuPreset {
  pool_menu_ids: string[];
  default_menu_tree: {
    children: MenuTreeNode[];
  };
  updated_at: string;
  updated_by: string;
}

// 菜单方案配置
export interface MenuScheme {
  scheme_id: string;          // 方案唯一ID
  tenant_id: string;          // 租户ID
  scheme_name: string;        // 方案名称
  roles: string[];            // 关联角色ID列表
  priority: number;           // 优先级
  is_active: boolean;         // 状态
  menu_tree: {
    children: MenuTreeNode[];
  };
  updated_at: string;
  updated_by: string;
}

// 可用菜单池项
export interface AvailableMenuItem {
  menu_id: string;
  menu_name: string;
  menu_name_i18n: I18nText;
  menu_type: MenuType;
  menu_icon?: string;
  feature_id?: string;
  feature_name?: string;
  module_name?: string;
  description?: string;
  is_added: boolean; // 是否已添加到菜单树
}

// 渲染后的菜单项（前端展示）
export interface RenderedMenuItem {
  id: string;
  name: string;
  icon: string;
  path?: string;
  type: MenuType;
  open_mode?: 'self' | 'blank';
  is_system?: boolean;
  permissions?: string[];
  children: RenderedMenuItem[];
}

// 菜单配置历史
export interface MenuConfigHistory {
  history_id: string;
  tenant_id: string;
  snapshot: TenantMenuConfig['menu_tree'];
  operation_type: 'create' | 'update' | 'restore' | 'rollback';
  created_at: string;
  created_by: string;
}
