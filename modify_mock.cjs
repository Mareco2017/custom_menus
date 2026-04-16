const fs = require('fs');

let content = fs.readFileSync('src/app/data/mockData.ts', 'utf-8');

// Update menuDesignerMeta
content = content.replace(/application_name:\s*'作业应用'/g, "application_name: '作业'");
content = content.replace(/application_name:\s*'考试应用'/g, "application_name: '考试'");
content = content.replace(/menu_certificate_mgmt:\s*{[^}]*}/, "menu_certificate_mgmt: { application_name: '证书', pool_item: true }");

// Update mockFeatures array
const featuresIndex = content.indexOf('];', content.indexOf('export const mockFeatures: Feature[] = ['));
if (featuresIndex !== -1 && !content.includes("feature_id: 'file_mgmt'")) {
    const newFeatures = `  ,
  {
    feature_id: 'file_mgmt',
    product_id: 'growth_platform',
    feature_name: '文件管理',
    feature_name_i18n: { 'zh-CN': '文件管理', 'en-US': 'File Management' },
    description: '管理文件',
    sort_order: 8
  },
  {
    feature_id: 'practice_mgmt',
    product_id: 'growth_platform',
    feature_name: '陪练管理',
    feature_name_i18n: { 'zh-CN': '陪练管理', 'en-US': 'Practice Management' },
    description: '管理陪练',
    sort_order: 9
  },
  {
    feature_id: 'project_map',
    product_id: 'growth_platform',
    feature_name: '项目地图',
    feature_name_i18n: { 'zh-CN': '项目地图', 'en-US': 'Project Map' },
    description: '管理项目地图',
    sort_order: 10
  }`;
    content = content.slice(0, featuresIndex) + newFeatures + content.slice(featuresIndex);
}

// Append new menus to extraDesignerMenus
const extraMenusIndex = content.lastIndexOf('];', content.indexOf('export const mockMenuDesignerSystemMenus'));
if (extraMenusIndex !== -1 && !content.includes("menu_id: 'menu_file_mgmt'")) {
    const newMenus = `,
  // 文件
  {
    menu_id: 'menu_file_mgmt',
    feature_id: 'file_mgmt',
    menu_name: '文件管理',
    menu_name_i18n: { 'zh-CN': '文件管理', 'en-US': 'File Management' },
    menu_type: 'group',
    menu_icon: 'Folder',
    is_system: false,
    default_sort_order: 1,
    application_name: '文件',
    pool_item: true
  },
  {
    menu_id: 'menu_file_list',
    feature_id: 'file_mgmt',
    menu_name: '文件列表',
    menu_name_i18n: { 'zh-CN': '文件列表', 'en-US': 'File List' },
    menu_type: 'group',
    menu_path: '/files/list',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_file_mgmt',
    default_sort_order: 1,
    application_name: '文件',
    pool_item: true
  },
  {
    menu_id: 'menu_file_upload',
    feature_id: 'file_mgmt',
    menu_name: '文件上传',
    menu_name_i18n: { 'zh-CN': '文件上传', 'en-US': 'File Upload' },
    menu_type: 'function',
    menu_path: '/files/upload',
    is_system: false,
    required_permission: 'create',
    parent_menu_id: 'menu_file_list',
    default_sort_order: 1,
    application_name: '文件',
    pool_item: true
  },
  {
    menu_id: 'menu_file_download',
    feature_id: 'file_mgmt',
    menu_name: '文件下载',
    menu_name_i18n: { 'zh-CN': '文件下载', 'en-US': 'File Download' },
    menu_type: 'function',
    menu_path: '/files/download',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_file_list',
    default_sort_order: 2,
    application_name: '文件',
    pool_item: true
  },

  // 陪练
  {
    menu_id: 'menu_practice_mgmt',
    feature_id: 'practice_mgmt',
    menu_name: '陪练管理',
    menu_name_i18n: { 'zh-CN': '陪练管理', 'en-US': 'Practice Management' },
    menu_type: 'group',
    menu_icon: 'Target',
    is_system: false,
    default_sort_order: 1,
    application_name: '陪练',
    pool_item: true
  },
  {
    menu_id: 'menu_practice_ai',
    feature_id: 'practice_mgmt',
    menu_name: 'AI陪练',
    menu_name_i18n: { 'zh-CN': 'AI陪练', 'en-US': 'AI Practice' },
    menu_type: 'group',
    menu_path: '/practice/ai',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_practice_mgmt',
    default_sort_order: 1,
    application_name: '陪练',
    pool_item: true
  },
  {
    menu_id: 'menu_practice_ai_config',
    feature_id: 'practice_mgmt',
    menu_name: '陪练配置',
    menu_name_i18n: { 'zh-CN': '陪练配置', 'en-US': 'AI Practice Config' },
    menu_type: 'function',
    menu_path: '/practice/ai/config',
    is_system: false,
    required_permission: 'create',
    parent_menu_id: 'menu_practice_ai',
    default_sort_order: 1,
    application_name: '陪练',
    pool_item: true
  },

  // 项目地图
  {
    menu_id: 'menu_project_map',
    feature_id: 'project_map',
    menu_name: '项目地图',
    menu_name_i18n: { 'zh-CN': '项目地图', 'en-US': 'Project Map' },
    menu_type: 'group',
    menu_icon: 'Map',
    is_system: false,
    default_sort_order: 1,
    application_name: '项目地图',
    pool_item: true
  },
  {
    menu_id: 'menu_project_map_list',
    feature_id: 'project_map',
    menu_name: '地图列表',
    menu_name_i18n: { 'zh-CN': '地图列表', 'en-US': 'Map List' },
    menu_type: 'group',
    menu_path: '/projects/map',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_project_map',
    default_sort_order: 1,
    application_name: '项目地图',
    pool_item: true
  },
  {
    menu_id: 'menu_project_map_create',
    feature_id: 'project_map',
    menu_name: '创建地图',
    menu_name_i18n: { 'zh-CN': '创建地图', 'en-US': 'Create Map' },
    menu_type: 'function',
    menu_path: '/projects/map/create',
    is_system: false,
    required_permission: 'create',
    parent_menu_id: 'menu_project_map_list',
    default_sort_order: 1,
    application_name: '项目地图',
    pool_item: true
  }
`;
    // Update certificate app names in extraDesignerMenus
    content = content.replace(/application_name:\s*'考试'/g, (match, offset) => {
      // Only change inside certificate menus
      const sub = content.substring(offset - 100, offset + 100);
      if (sub.includes('certificate')) {
         return "application_name: '证书'";
      }
      return match;
    });
    
    content = content.slice(0, extraMenusIndex) + newMenus + content.slice(extraMenusIndex);
}

fs.writeFileSync('src/app/data/mockData.ts', content, 'utf-8');
console.log('done');
