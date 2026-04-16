// 权限类型定义

export interface Feature {
  feature_id: string;
  product_id: string;
  feature_name: string;
  feature_name_i18n: {
    'zh-CN': string;
    'en-US'?: string;
  };
  description: string;
  sort_order: number;
}

export interface PermissionItem {
  id: string;
  feature_id: string;
  permission_key: 'use' | 'create' | 'edit' | 'delete' | 'export';
  permission_name: string;
  description: string;
}

export interface RolePermission {
  id: string;
  tenant_id: string;
  role_id: string;
  role_name: string;
  feature_id: string;
  permissions: string[]; // ['use', 'create', 'edit']
}

export interface UserPermission {
  user_id: string;
  tenant_id: string;
  role_id: string;
  features: {
    [feature_id: string]: string[]; // feature_id -> permissions
  };
}
