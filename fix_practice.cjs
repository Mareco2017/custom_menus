const fs = require('fs');
let content = fs.readFileSync('src/app/data/mockData.ts', 'utf-8');

// Replace feature in mockFeatures
content = content.replace(
`  {
    feature_id: 'practice_mgmt',
    product_id: 'growth_platform',
    feature_name: '陪练管理',
    feature_name_i18n: { 'zh-CN': '陪练管理', 'en-US': 'Practice Management' },
    description: '管理陪练',
    sort_order: 9
  },`,
`  {
    feature_id: 'practice_script_mgmt',
    product_id: 'growth_platform',
    feature_name: '话术陪练',
    feature_name_i18n: { 'zh-CN': '话术陪练', 'en-US': 'Script Practice' },
    description: '话术陪练',
    sort_order: 9
  },
  {
    feature_id: 'practice_scenario_mgmt',
    product_id: 'growth_platform',
    feature_name: '情景陪练',
    feature_name_i18n: { 'zh-CN': '情景陪练', 'en-US': 'Scenario Practice' },
    description: '情景陪练',
    sort_order: 10
  },
  {
    feature_id: 'practice_record_mgmt',
    product_id: 'growth_platform',
    feature_name: '陪练记录',
    feature_name_i18n: { 'zh-CN': '陪练记录', 'en-US': 'Practice Record' },
    description: '陪练记录',
    sort_order: 11
  },
  {
    feature_id: 'practice_basic_data',
    product_id: 'growth_platform',
    feature_name: '基础数据',
    feature_name_i18n: { 'zh-CN': '基础数据', 'en-US': 'Basic Data' },
    description: '基础数据',
    sort_order: 12
  },`
);

// Remove the old extra menus for practice
const startStr = "  // 陪练\n  {\n    menu_id: 'menu_practice_mgmt'";
const endStr = "\n\n  // 项目地图";
const startIndex = content.indexOf(startStr);
const endIndex = content.indexOf(endStr);
if (startIndex !== -1 && endIndex !== -1) {
  content = content.slice(0, startIndex) + endStr + content.slice(endIndex + endStr.length);
}

// Now append the new practice menus right before '];'
const extraMenusIndex = content.lastIndexOf('];', content.indexOf('export const mockMenuDesignerSystemMenus'));

const newMenus = `
  // 陪练应用 - 话术陪练
  {
    menu_id: 'menu_practice_script_mgmt',
    feature_id: 'practice_script_mgmt',
    menu_name: '话术陪练',
    menu_name_i18n: { 'zh-CN': '话术陪练', 'en-US': 'Script Practice' },
    menu_type: 'group',
    menu_icon: 'Mic',
    is_system: false,
    default_sort_order: 1,
    application_name: '陪练',
    pool_item: true
  },
  {
    menu_id: 'menu_practice_script_category',
    feature_id: 'practice_script_mgmt',
    menu_name: '话术分类',
    menu_name_i18n: { 'zh-CN': '话术分类', 'en-US': 'Script Category' },
    menu_type: 'function',
    menu_path: '/practice/script/category',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_practice_script_mgmt',
    default_sort_order: 1,
    application_name: '陪练',
    pool_item: true
  },
  {
    menu_id: 'menu_practice_script_bank',
    feature_id: 'practice_script_mgmt',
    menu_name: '话术库',
    menu_name_i18n: { 'zh-CN': '话术库', 'en-US': 'Script Bank' },
    menu_type: 'function',
    menu_path: '/practice/script/bank',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_practice_script_mgmt',
    default_sort_order: 2,
    application_name: '陪练',
    pool_item: true
  },
  {
    menu_id: 'menu_practice_script_theme',
    feature_id: 'practice_script_mgmt',
    menu_name: '话术训练主题',
    menu_name_i18n: { 'zh-CN': '话术训练主题', 'en-US': 'Training Theme' },
    menu_type: 'function',
    menu_path: '/practice/script/theme',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_practice_script_mgmt',
    default_sort_order: 3,
    application_name: '陪练',
    pool_item: true
  },
  {
    menu_id: 'menu_practice_script_task',
    feature_id: 'practice_script_mgmt',
    menu_name: '话术训练任务',
    menu_name_i18n: { 'zh-CN': '话术训练任务', 'en-US': 'Training Task' },
    menu_type: 'function',
    menu_path: '/practice/script/task',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_practice_script_mgmt',
    default_sort_order: 4,
    application_name: '陪练',
    pool_item: true
  },

  // 陪练应用 - 情景陪练
  {
    menu_id: 'menu_practice_scenario_mgmt',
    feature_id: 'practice_scenario_mgmt',
    menu_name: '情景陪练',
    menu_name_i18n: { 'zh-CN': '情景陪练', 'en-US': 'Scenario Practice' },
    menu_type: 'group',
    menu_icon: 'Video',
    is_system: false,
    default_sort_order: 2,
    application_name: '陪练',
    pool_item: true
  },

  // 陪练应用 - 陪练记录
  {
    menu_id: 'menu_practice_record_mgmt',
    feature_id: 'practice_record_mgmt',
    menu_name: '陪练记录',
    menu_name_i18n: { 'zh-CN': '陪练记录', 'en-US': 'Practice Record' },
    menu_type: 'group',
    menu_icon: 'ClipboardList',
    is_system: false,
    default_sort_order: 3,
    application_name: '陪练',
    pool_item: true
  },

  // 陪练应用 - 基础数据
  {
    menu_id: 'menu_practice_basic_data',
    feature_id: 'practice_basic_data',
    menu_name: '基础数据',
    menu_name_i18n: { 'zh-CN': '基础数据', 'en-US': 'Basic Data' },
    menu_type: 'group',
    menu_icon: 'Database',
    is_system: false,
    default_sort_order: 4,
    application_name: '陪练',
    pool_item: true
  },
`;
if (extraMenusIndex !== -1 && !content.includes("menu_id: 'menu_practice_script_mgmt'")) {
    content = content.slice(0, extraMenusIndex) + newMenus + content.slice(extraMenusIndex);
}

fs.writeFileSync('src/app/data/mockData.ts', content, 'utf-8');
console.log('fixed practice');
