const fs = require('fs');

let content = fs.readFileSync('src/app/data/mockData.ts', 'utf-8');

// Update mockFeatures array
const featuresIndex = content.indexOf('];', content.indexOf('export const mockFeatures: Feature[] = ['));
if (featuresIndex !== -1 && !content.includes("feature_id: 'question_mgmt'")) {
    const newFeatures = `  ,
  {
    feature_id: 'question_mgmt',
    product_id: 'growth_platform',
    feature_name: '题库管理',
    feature_name_i18n: { 'zh-CN': '题库管理', 'en-US': 'Question Management' },
    description: '管理考试题库',
    sort_order: 11
  },
  {
    feature_id: 'paper_mgmt',
    product_id: 'growth_platform',
    feature_name: '试卷管理',
    feature_name_i18n: { 'zh-CN': '试卷管理', 'en-US': 'Paper Management' },
    description: '管理考试试卷',
    sort_order: 12
  }`;
    content = content.slice(0, featuresIndex) + newFeatures + content.slice(featuresIndex);
}

// Append new menus to extraDesignerMenus
const extraMenusIndex = content.lastIndexOf('];', content.indexOf('export const mockMenuDesignerSystemMenus'));
if (extraMenusIndex !== -1 && !content.includes("menu_id: 'menu_question_mgmt'")) {
    const newMenus = `,
  // 题库管理
  {
    menu_id: 'menu_question_mgmt',
    feature_id: 'question_mgmt',
    menu_name: '题库管理',
    menu_name_i18n: { 'zh-CN': '题库管理', 'en-US': 'Question Management' },
    menu_type: 'group',
    menu_icon: 'Database',
    is_system: false,
    default_sort_order: 1,
    application_name: '考试',
    pool_item: true
  },
  {
    menu_id: 'menu_question_bank',
    feature_id: 'question_mgmt',
    menu_name: '题库配置',
    menu_name_i18n: { 'zh-CN': '题库配置', 'en-US': 'Question Bank Config' },
    menu_type: 'group',
    is_system: false,
    parent_menu_id: 'menu_question_mgmt',
    default_sort_order: 1,
    application_name: '考试',
    pool_item: true
  },
  {
    menu_id: 'menu_question_list',
    feature_id: 'question_mgmt',
    menu_name: '题目列表',
    menu_name_i18n: { 'zh-CN': '题目列表', 'en-US': 'Question List' },
    menu_type: 'group',
    is_system: false,
    parent_menu_id: 'menu_question_bank',
    default_sort_order: 1,
    application_name: '考试',
    pool_item: true
  },
  {
    menu_id: 'menu_question_create',
    feature_id: 'question_mgmt',
    menu_name: '新建题目',
    menu_name_i18n: { 'zh-CN': '新建题目', 'en-US': 'Create Question' },
    menu_type: 'function',
    menu_path: '/questions/create',
    is_system: false,
    required_permission: 'create',
    parent_menu_id: 'menu_question_list',
    default_sort_order: 1,
    application_name: '考试',
    pool_item: true
  },
  {
    menu_id: 'menu_question_import',
    feature_id: 'question_mgmt',
    menu_name: '导入题目',
    menu_name_i18n: { 'zh-CN': '导入题目', 'en-US': 'Import Question' },
    menu_type: 'function',
    menu_path: '/questions/import',
    is_system: false,
    required_permission: 'create',
    parent_menu_id: 'menu_question_list',
    default_sort_order: 2,
    application_name: '考试',
    pool_item: true
  },

  // 试卷管理
  {
    menu_id: 'menu_paper_mgmt',
    feature_id: 'paper_mgmt',
    menu_name: '试卷管理',
    menu_name_i18n: { 'zh-CN': '试卷管理', 'en-US': 'Paper Management' },
    menu_type: 'group',
    menu_icon: 'FileText',
    is_system: false,
    default_sort_order: 2,
    application_name: '考试',
    pool_item: true
  },
  {
    menu_id: 'menu_paper_bank',
    feature_id: 'paper_mgmt',
    menu_name: '试卷库',
    menu_name_i18n: { 'zh-CN': '试卷库', 'en-US': 'Paper Bank' },
    menu_type: 'group',
    is_system: false,
    parent_menu_id: 'menu_paper_mgmt',
    default_sort_order: 1,
    application_name: '考试',
    pool_item: true
  },
  {
    menu_id: 'menu_paper_list',
    feature_id: 'paper_mgmt',
    menu_name: '试卷列表',
    menu_name_i18n: { 'zh-CN': '试卷列表', 'en-US': 'Paper List' },
    menu_type: 'group',
    is_system: false,
    parent_menu_id: 'menu_paper_bank',
    default_sort_order: 1,
    application_name: '考试',
    pool_item: true
  },
  {
    menu_id: 'menu_paper_create',
    feature_id: 'paper_mgmt',
    menu_name: '新建试卷',
    menu_name_i18n: { 'zh-CN': '新建试卷', 'en-US': 'Create Paper' },
    menu_type: 'function',
    menu_path: '/papers/create',
    is_system: false,
    required_permission: 'create',
    parent_menu_id: 'menu_paper_list',
    default_sort_order: 1,
    application_name: '考试',
    pool_item: true
  },
  {
    menu_id: 'menu_paper_review',
    feature_id: 'paper_mgmt',
    menu_name: '试卷审核',
    menu_name_i18n: { 'zh-CN': '试卷审核', 'en-US': 'Review Paper' },
    menu_type: 'function',
    menu_path: '/papers/review',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_paper_list',
    default_sort_order: 2,
    application_name: '考试',
    pool_item: true
  }
`;
    content = content.slice(0, extraMenusIndex) + newMenus + content.slice(extraMenusIndex);
}

fs.writeFileSync('src/app/data/mockData.ts', content, 'utf-8');
console.log('done');
