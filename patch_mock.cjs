const fs = require('fs');
const content = fs.readFileSync('src/app/data/mockData.ts', 'utf8');

const importReplacement = `import { SystemMenu, TenantMenuConfig, MenuConfigHistory, MenuTreeNode, MenuScheme } from '../types/menu';`;
const newContent = content.replace(
  `import { SystemMenu, TenantMenuConfig, MenuConfigHistory, MenuTreeNode } from '../types/menu';`,
  importReplacement
);

const schemesStr = `

export const mockMenuSchemes: MenuScheme[] = [
  {
    scheme_id: 'scheme_default',
    tenant_id: 'tenant_demo',
    scheme_name: '系统默认方案',
    roles: ['admin', 'teacher', 'student'],
    priority: 100,
    is_active: true,
    is_default: true,
    menu_tree: mockMenuDesignerConfig.menu_tree,
    updated_at: '2026-03-18T00:00:00Z',
    updated_by: 'admin'
  },
  {
    scheme_id: 'scheme_teacher',
    tenant_id: 'tenant_demo',
    scheme_name: '讲师专属方案',
    roles: ['teacher'],
    priority: 10,
    is_active: true,
    menu_tree: {
      children: [
        mockMenuDesignerConfig.menu_tree.children[0] // just take the training center
      ]
    },
    updated_at: '2026-03-20T10:00:00Z',
    updated_by: 'admin'
  }
];
`;

fs.writeFileSync('src/app/data/mockData.ts', newContent + schemesStr);
