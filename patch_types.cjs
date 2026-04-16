const fs = require('fs');
const content = fs.readFileSync('src/app/types/menu.ts', 'utf8');
const newContent = content.replace(
`// 租户菜单配置
export interface TenantMenuConfig {
  tenant_id: string;
  menu_tree: {
    children: MenuTreeNode[];
  };
  updated_at: string;
  updated_by: string;
}`,
`// 租户菜单配置
export interface TenantMenuConfig {
  tenant_id: string;
  menu_tree: {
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
  is_default?: boolean;       // 是否为默认方案
  menu_tree: {
    children: MenuTreeNode[];
  };
  updated_at: string;
  updated_by: string;
}`
);
fs.writeFileSync('src/app/types/menu.ts', newContent);
