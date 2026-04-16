const fs = require('fs');

let content = fs.readFileSync('src/app/data/mockData.ts', 'utf-8');

// Add parent_menu_id: 'menu_training' to top-level mock menus
content = content.replace(
  /menu_id:\s*'menu_file_mgmt',\s*feature_id:\s*'file_mgmt',/g,
  "menu_id: 'menu_file_mgmt', feature_id: 'file_mgmt', parent_menu_id: 'menu_training',"
);

content = content.replace(
  /menu_id:\s*'menu_practice_mgmt',\s*feature_id:\s*'practice_mgmt',/g,
  "menu_id: 'menu_practice_mgmt', feature_id: 'practice_mgmt', parent_menu_id: 'menu_training',"
);

content = content.replace(
  /menu_id:\s*'menu_project_map',\s*feature_id:\s*'project_map',/g,
  "menu_id: 'menu_project_map', feature_id: 'project_map', parent_menu_id: 'menu_training',"
);

// Add 4th level menus for Exam
const examExtra = `
  {
    menu_id: 'menu_exam_stats_group',
    feature_id: 'exam_mgmt',
    menu_name: '考试统计分组',
    menu_name_i18n: { 'zh-CN': '考试统计分组', 'en-US': 'Exam Stats Group' },
    menu_type: 'group',
    is_system: false,
    parent_menu_id: 'menu_exam_mgmt',
    default_sort_order: 10,
    application_name: '考试',
    pool_item: true
  },
  {
    menu_id: 'menu_exam_stats_dept',
    feature_id: 'exam_mgmt',
    menu_name: '部门统计',
    menu_name_i18n: { 'zh-CN': '部门统计', 'en-US': 'Dept Stats' },
    menu_type: 'function',
    menu_path: '/exams/stats/dept',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_exam_stats_group',
    default_sort_order: 1,
    application_name: '考试',
    pool_item: true
  },
  {
    menu_id: 'menu_exam_stats_person',
    feature_id: 'exam_mgmt',
    menu_name: '个人统计',
    menu_name_i18n: { 'zh-CN': '个人统计', 'en-US': 'Person Stats' },
    menu_type: 'function',
    menu_path: '/exams/stats/person',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_exam_stats_group',
    default_sort_order: 2,
    application_name: '考试',
    pool_item: true
  },
`;

// Add 4th level menus for Homework
const homeworkExtra = `
  {
    menu_id: 'menu_homework_stats_group',
    feature_id: 'homework_mgmt',
    menu_name: '作业统计分组',
    menu_name_i18n: { 'zh-CN': '作业统计分组', 'en-US': 'Homework Stats Group' },
    menu_type: 'group',
    is_system: false,
    parent_menu_id: 'menu_homework_mgmt',
    default_sort_order: 10,
    application_name: '作业',
    pool_item: true
  },
  {
    menu_id: 'menu_homework_stats_class',
    feature_id: 'homework_mgmt',
    menu_name: '班级统计',
    menu_name_i18n: { 'zh-CN': '班级统计', 'en-US': 'Class Stats' },
    menu_type: 'function',
    menu_path: '/homework/stats/class',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_homework_stats_group',
    default_sort_order: 1,
    application_name: '作业',
    pool_item: true
  },
`;

const extraMenusIndex = content.lastIndexOf('];', content.indexOf('export const mockMenuDesignerSystemMenus'));
if (extraMenusIndex !== -1 && !content.includes("menu_id: 'menu_exam_stats_group'")) {
    content = content.slice(0, extraMenusIndex) + "," + examExtra + homeworkExtra + content.slice(extraMenusIndex);
}

fs.writeFileSync('src/app/data/mockData.ts', content, 'utf-8');
console.log('done');
