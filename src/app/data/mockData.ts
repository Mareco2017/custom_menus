import type { 
  SystemMenu, 
  TenantMenuConfig, 
  AvailableMenuItem,
  MenuConfigHistory,
  MenuScheme,
  PlatformMenuPreset
} from '../types/menu';
import type { Feature, RolePermission, UserPermission } from '../types/permission';
import type { DesignerSystemMenu, DesignerNode, RolePreviewDefinition } from '../lib/menuDesigner';
import { createMenuNodeFromTemplate } from '../lib/menuDesigner';

// 模拟产品功能数据
export const mockFeatures: Feature[] = [
  {
    feature_id: 'course_mgmt',
    product_id: 'growth_platform',
    feature_name: '课程管理',
    feature_name_i18n: {
      'zh-CN': '课程管理',
      'en-US': 'Course Management'
    },
    description: '管理课程的创建、编辑、发布',
    sort_order: 1
  },
  {
    feature_id: 'exam_mgmt',
    product_id: 'growth_platform',
    feature_name: '考试管理',
    feature_name_i18n: {
      'zh-CN': '考试管理',
      'en-US': 'Exam Management'
    },
    description: '管理考试和试卷',
    sort_order: 2
  },
  {
    feature_id: 'homework_mgmt',
    product_id: 'growth_platform',
    feature_name: '作业管理',
    feature_name_i18n: {
      'zh-CN': '作业管理',
      'en-US': 'Homework Management'
    },
    description: '管理作业的布置和批改',
    sort_order: 3
  },
  {
    feature_id: 'signup_mgmt',
    product_id: 'growth_platform',
    feature_name: '报名管理',
    feature_name_i18n: {
      'zh-CN': '报名管理',
      'en-US': 'Registration Management'
    },
    description: '管理培训报名',
    sort_order: 4
  },
  {
    feature_id: 'training_plan',
    product_id: 'growth_platform',
    feature_name: '培训计划',
    feature_name_i18n: {
      'zh-CN': '培训计划',
      'en-US': 'Training Plan'
    },
    description: '管理培训计划',
    sort_order: 5
  },
  {
    feature_id: 'report_mgmt',
    product_id: 'growth_platform',
    feature_name: '学习报表',
    feature_name_i18n: {
      'zh-CN': '学习报表',
      'en-US': 'Learning Report'
    },
    description: '查看学习数据报表',
    sort_order: 6
  },
  {
    feature_id: 'student_mgmt',
    product_id: 'growth_platform',
    feature_name: '学员管理',
    feature_name_i18n: {
      'zh-CN': '学员管理',
      'en-US': 'Student Management'
    },
    description: '管理学员信息',
    sort_order: 7
  }
  ,
  {
    feature_id: 'file_mgmt',
    product_id: 'growth_platform',
    feature_name: '文件管理',
    feature_name_i18n: { 'zh-CN': '文件管理', 'en-US': 'File Management' },
    description: '管理文件',
    sort_order: 8
  },
  {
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
  },
  {
    feature_id: 'project_map',
    product_id: 'growth_platform',
    feature_name: '项目地图',
    feature_name_i18n: { 'zh-CN': '项目地图', 'en-US': 'Project Map' },
    description: '管理项目地图',
    sort_order: 10
  },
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
  }];

// 模拟系统菜单定义
export const mockSystemMenus: SystemMenu[] = [
  // 一级菜单 - 培训管理
  {
    menu_id: 'menu_training',
    menu_name: '培训平台',
    menu_name_i18n: {
      'zh-CN': '培训平台',
      'en-US': 'Training'
    },
    menu_type: 'group',
    menu_icon: 'GraduationCap',
    is_system: false,
    default_sort_order: 1
  },
  
  // 二级菜单 - 课程管理
  {
    menu_id: 'menu_course_mgmt',
    menu_name: '课程管理',
    menu_name_i18n: {
      'zh-CN': '课程管理',
      'en-US': 'Course Management'
    },
    menu_type: 'group',
    menu_icon: 'BookOpen',
    is_system: false,
    parent_menu_id: 'menu_training',
    default_sort_order: 1
  },
  
  // 三级菜单 - 课程管理子项
  {
    menu_id: 'menu_course_list',
    feature_id: 'course_mgmt',
    menu_name: '课程列表',
    menu_name_i18n: {
      'zh-CN': '课程列表',
      'en-US': 'Course List'
    },
    menu_type: 'group',
    menu_path: '/courses/list',
    menu_icon: 'FileText',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_course_mgmt',
    default_sort_order: 1
  },
  
  // 四级菜单 - 课程列表子项（二级菜单）
  {
    menu_id: 'menu_course_all',
    feature_id: 'course_mgmt',
    menu_name: '全部课程',
    menu_name_i18n: {
      'zh-CN': '全部课程',
      'en-US': 'All Courses'
    },
    menu_type: 'function',
    menu_path: '/courses/list/all',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_course_list',
    default_sort_order: 1
  },
  {
    menu_id: 'menu_course_online',
    feature_id: 'course_mgmt',
    menu_name: '线上课程',
    menu_name_i18n: {
      'zh-CN': '线上课程',
      'en-US': 'Online Courses'
    },
    menu_type: 'function',
    menu_path: '/courses/list/online',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_course_list',
    default_sort_order: 2
  },
  {
    menu_id: 'menu_course_offline',
    feature_id: 'course_mgmt',
    menu_name: '线下课程',
    menu_name_i18n: {
      'zh-CN': '线下课程',
      'en-US': 'Offline Courses'
    },
    menu_type: 'function',
    menu_path: '/courses/list/offline',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_course_list',
    default_sort_order: 3
  },
  {
    menu_id: 'menu_course_favorite',
    feature_id: 'course_mgmt',
    menu_name: '收藏课程',
    menu_name_i18n: {
      'zh-CN': '收藏课程',
      'en-US': 'Favorite Courses'
    },
    menu_type: 'function',
    menu_path: '/courses/list/favorite',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_course_list',
    default_sort_order: 4
  },
  {
    menu_id: 'menu_course_create',
    feature_id: 'course_mgmt',
    menu_name: '创建课程',
    menu_name_i18n: {
      'zh-CN': '创建课程',
      'en-US': 'Create Course'
    },
    menu_type: 'function',
    menu_path: '/courses/create',
    menu_icon: 'FileText',
    is_system: false,
    required_permission: 'create',
    parent_menu_id: 'menu_course_mgmt',
    default_sort_order: 2
  },
  {
    menu_id: 'menu_course_category',
    feature_id: 'course_mgmt',
    menu_name: '课程分类',
    menu_name_i18n: {
      'zh-CN': '课程分类',
      'en-US': 'Course Category'
    },
    menu_type: 'function',
    menu_path: '/courses/category',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_course_mgmt',
    default_sort_order: 3
  },
  
  // 二级菜单 - 学习中心
  {
    menu_id: 'menu_learning_center',
    menu_name: '学习中心',
    menu_name_i18n: {
      'zh-CN': '学习中心',
      'en-US': 'Learning Center'
    },
    menu_type: 'group',
    menu_icon: 'Users',
    is_system: false,
    parent_menu_id: 'menu_training',
    default_sort_order: 2
  },
  
  // 三级菜单 - 练习管理
  {
    menu_id: 'menu_practice_mgmt',
    menu_name: '练习管理',
    menu_name_i18n: {
      'zh-CN': '练习管理',
      'en-US': 'Practice Management'
    },
    menu_type: 'group',
    is_system: false,
    parent_menu_id: 'menu_learning_center',
    default_sort_order: 1
  },
  
  // 四级菜单 - 练习管理子项
  {
    menu_id: 'menu_exercise_mgmt',
    feature_id: 'homework_mgmt',
    menu_name: '习题管理',
    menu_name_i18n: {
      'zh-CN': '习题管理',
      'en-US': 'Exercise Management'
    },
    menu_type: 'function',
    menu_path: '/learning/practice/exercises',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_practice_mgmt',
    default_sort_order: 1
  },
  {
    menu_id: 'menu_exercise_import',
    feature_id: 'homework_mgmt',
    menu_name: '习题导入',
    menu_name_i18n: {
      'zh-CN': '习题导入',
      'en-US': 'Exercise Import'
    },
    menu_type: 'function',
    menu_path: '/learning/practice/import',
    is_system: false,
    required_permission: 'create',
    parent_menu_id: 'menu_practice_mgmt',
    default_sort_order: 2
  },
  {
    menu_id: 'menu_exercise_bank',
    feature_id: 'homework_mgmt',
    menu_name: '题库管理',
    menu_name_i18n: {
      'zh-CN': '题库管理',
      'en-US': 'Question Bank'
    },
    menu_type: 'function',
    menu_path: '/learning/practice/bank',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_practice_mgmt',
    default_sort_order: 3
  },
  
  // 二级菜单 - 作业管理
  {
    menu_id: 'menu_homework_mgmt',
    menu_name: '作业管理',
    menu_name_i18n: {
      'zh-CN': '作业管理',
      'en-US': 'Homework Management'
    },
    menu_type: 'group',
    menu_icon: 'ClipboardList',
    is_system: false,
    parent_menu_id: 'menu_training',
    default_sort_order: 3
  },
  
  // 三级菜单 - 作业管理子项
  {
    menu_id: 'menu_homework_list',
    feature_id: 'homework_mgmt',
    menu_name: '作业列表',
    menu_name_i18n: {
      'zh-CN': '作业列表',
      'en-US': 'Homework List'
    },
    menu_type: 'function',
    menu_path: '/homework/list',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_homework_mgmt',
    default_sort_order: 1
  },
  {
    menu_id: 'menu_homework_create',
    feature_id: 'homework_mgmt',
    menu_name: '创建作业',
    menu_name_i18n: {
      'zh-CN': '创建作业',
      'en-US': 'Create Homework'
    },
    menu_type: 'function',
    menu_path: '/homework/create',
    is_system: false,
    required_permission: 'create',
    parent_menu_id: 'menu_homework_mgmt',
    default_sort_order: 2
  },
  {
    menu_id: 'menu_homework_review',
    feature_id: 'homework_mgmt',
    menu_name: '作业批改',
    menu_name_i18n: {
      'zh-CN': '作业批改',
      'en-US': 'Homework Review'
    },
    menu_type: 'function',
    menu_path: '/homework/review',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_homework_mgmt',
    default_sort_order: 3
  },
  {
    menu_id: 'menu_homework_stats',
    feature_id: 'homework_mgmt',
    menu_name: '作业统计',
    menu_name_i18n: {
      'zh-CN': '作业统计',
      'en-US': 'Homework Statistics'
    },
    menu_type: 'function',
    menu_path: '/homework/stats',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_homework_mgmt',
    default_sort_order: 4
  },
  
  // 二级菜单 - 报名管理
  {
    menu_id: 'menu_signup_mgmt',
    menu_name: '报名管理',
    menu_name_i18n: {
      'zh-CN': '报名管理',
      'en-US': 'Registration Management'
    },
    menu_type: 'group',
    menu_icon: 'ClipboardCheck',
    is_system: false,
    parent_menu_id: 'menu_training',
    default_sort_order: 4
  },
  
  // 三级菜单 - 报名管理子项
  {
    menu_id: 'menu_signup_list',
    feature_id: 'signup_mgmt',
    menu_name: '报名列表',
    menu_name_i18n: {
      'zh-CN': '报名列表',
      'en-US': 'Registration List'
    },
    menu_type: 'function',
    menu_path: '/signup/list',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_signup_mgmt',
    default_sort_order: 1
  },
  {
    menu_id: 'menu_signup_audit',
    feature_id: 'signup_mgmt',
    menu_name: '报名审核',
    menu_name_i18n: {
      'zh-CN': '报名审核',
      'en-US': 'Registration Audit'
    },
    menu_type: 'function',
    menu_path: '/signup/audit',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_signup_mgmt',
    default_sort_order: 2
  },
  
  // 二级菜单 - 培训计划
  {
    menu_id: 'menu_training_plan_group',
    menu_name: '培训计划',
    menu_name_i18n: {
      'zh-CN': '培训计划',
      'en-US': 'Training Plan'
    },
    menu_type: 'group',
    menu_icon: 'Calendar',
    is_system: false,
    parent_menu_id: 'menu_training',
    default_sort_order: 5
  },
  
  // 三级菜单 - 培训计划子项
  {
    menu_id: 'menu_training_plan_list',
    feature_id: 'training_plan',
    menu_name: '计划列表',
    menu_name_i18n: {
      'zh-CN': '计划列表',
      'en-US': 'Plan List'
    },
    menu_type: 'function',
    menu_path: '/training-plan/list',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_training_plan_group',
    default_sort_order: 1
  },
  {
    menu_id: 'menu_training_plan_create',
    feature_id: 'training_plan',
    menu_name: '创建计划',
    menu_name_i18n: {
      'zh-CN': '创建计划',
      'en-US': 'Create Plan'
    },
    menu_type: 'function',
    menu_path: '/training-plan/create',
    is_system: false,
    required_permission: 'create',
    parent_menu_id: 'menu_training_plan_group',
    default_sort_order: 2
  },
  
  // 三级菜单 - 学习记录
  {
    menu_id: 'menu_learning_record',
    feature_id: 'course_mgmt',
    menu_name: '学习记录',
    menu_name_i18n: {
      'zh-CN': '学习记录',
      'en-US': 'Learning Record'
    },
    menu_type: 'function',
    menu_path: '/learning/records',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_learning_center',
    default_sort_order: 3
  },
  
  // 三级菜单 - 学习统计
  {
    menu_id: 'menu_learning_stats',
    menu_name: '学习统计',
    menu_name_i18n: {
      'zh-CN': '学习统计',
      'en-US': 'Learning Statistics'
    },
    menu_type: 'group',
    is_system: false,
    parent_menu_id: 'menu_learning_center',
    default_sort_order: 4
  },
  
  // 四级菜单 - 学习统计子项
  {
    menu_id: 'menu_stats_overview',
    feature_id: 'report_mgmt',
    menu_name: '统计概览',
    menu_name_i18n: {
      'zh-CN': '统计概览',
      'en-US': 'Statistics Overview'
    },
    menu_type: 'function',
    menu_path: '/learning/stats/overview',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_learning_stats',
    default_sort_order: 1
  },
  {
    menu_id: 'menu_stats_progress',
    feature_id: 'report_mgmt',
    menu_name: '进度分析',
    menu_name_i18n: {
      'zh-CN': '进度分析',
      'en-US': 'Progress Analysis'
    },
    menu_type: 'function',
    menu_path: '/learning/stats/progress',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_learning_stats',
    default_sort_order: 2
  },
  {
    menu_id: 'menu_stats_ranking',
    feature_id: 'report_mgmt',
    menu_name: '排行榜',
    menu_name_i18n: {
      'zh-CN': '排行榜',
      'en-US': 'Ranking'
    },
    menu_type: 'function',
    menu_path: '/learning/stats/ranking',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_learning_stats',
    default_sort_order: 3
  },
  
  // 二级菜单 - 考评中心
  {
    menu_id: 'menu_exam_center',
    menu_name: '考评中心',
    menu_name_i18n: {
      'zh-CN': '考评中心',
      'en-US': 'Exam Center'
    },
    menu_type: 'group',
    menu_icon: 'FileText',
    is_system: false,
    parent_menu_id: 'menu_training',
    default_sort_order: 3
  },
  
  // 三级菜单 - 考试管理
  {
    menu_id: 'menu_exam_mgmt',
    menu_name: '考试管理',
    menu_name_i18n: {
      'zh-CN': '考试管理',
      'en-US': 'Exam Management'
    },
    menu_type: 'group',
    is_system: false,
    parent_menu_id: 'menu_exam_center',
    default_sort_order: 1
  },
  
  // 四级菜单 - 考试管理子项
  {
    menu_id: 'menu_exam_list',
    feature_id: 'exam_mgmt',
    menu_name: '考试列表',
    menu_name_i18n: {
      'zh-CN': '考试列表',
      'en-US': 'Exam List'
    },
    menu_type: 'function',
    menu_path: '/exams/list',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_exam_mgmt',
    default_sort_order: 1
  },
  {
    menu_id: 'menu_exam_create',
    feature_id: 'exam_mgmt',
    menu_name: '创建考试',
    menu_name_i18n: {
      'zh-CN': '创建考试',
      'en-US': 'Create Exam'
    },
    menu_type: 'function',
    menu_path: '/exams/create',
    is_system: false,
    required_permission: 'create',
    parent_menu_id: 'menu_exam_mgmt',
    default_sort_order: 2
  },
  {
    menu_id: 'menu_exam_signup',
    feature_id: 'signup_mgmt',
    menu_name: '考试报名',
    menu_name_i18n: {
      'zh-CN': '考试报名',
      'en-US': 'Exam Registration'
    },
    menu_type: 'function',
    menu_path: '/exams/signup',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_exam_mgmt',
    default_sort_order: 3
  },
  {
    menu_id: 'menu_exam_paper',
    feature_id: 'exam_mgmt',
    menu_name: '试卷管理',
    menu_name_i18n: {
      'zh-CN': '试卷管理',
      'en-US': 'Paper Management'
    },
    menu_type: 'function',
    menu_path: '/exams/papers',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_exam_mgmt',
    default_sort_order: 4
  },
  {
    menu_id: 'menu_exam_question',
    feature_id: 'exam_mgmt',
    menu_name: '题库管理',
    menu_name_i18n: {
      'zh-CN': '题库管理',
      'en-US': 'Question Bank'
    },
    menu_type: 'function',
    menu_path: '/exams/questions',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_exam_mgmt',
    default_sort_order: 5
  },
  {
    menu_id: 'menu_exam_stats',
    feature_id: 'exam_mgmt',
    menu_name: '考试统计',
    menu_name_i18n: {
      'zh-CN': '考试统计',
      'en-US': 'Exam Statistics'
    },
    menu_type: 'function',
    menu_path: '/exams/stats',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_exam_mgmt',
    default_sort_order: 6
  },
  
  // 三级菜单 - 成绩管理
  {
    menu_id: 'menu_grade_mgmt',
    feature_id: 'exam_mgmt',
    menu_name: '成绩管理',
    menu_name_i18n: {
      'zh-CN': '成绩管理',
      'en-US': 'Grade Management'
    },
    menu_type: 'function',
    menu_path: '/exams/grades',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_exam_center',
    default_sort_order: 2
  },
  
  // 二级菜单
  {
    menu_id: 'menu_training_plan',
    feature_id: 'training_plan',
    menu_name: '培训计划',
    menu_name_i18n: {
      'zh-CN': '培训计划',
      'en-US': 'Training Plan'
    },
    menu_type: 'function',
    menu_path: '/training-plan',
    menu_icon: 'Calendar',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_training',
    default_sort_order: 4
  },
  
  // 一级菜单 - 数据分析
  {
    menu_id: 'menu_data',
    menu_name: '数据分析',
    menu_name_i18n: {
      'zh-CN': '数据分析',
      'en-US': 'Analytics'
    },
    menu_type: 'group',
    menu_icon: 'BarChart3',
    is_system: false,
    default_sort_order: 2
  },
  {
    menu_id: 'menu_report',
    feature_id: 'report_mgmt',
    menu_name: '学习报表',
    menu_name_i18n: {
      'zh-CN': '学习报表',
      'en-US': 'Learning Report'
    },
    menu_type: 'group',
    menu_path: '/reports',
    menu_icon: 'PieChart',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_data',
    default_sort_order: 1
  },
  
  // 三级菜单 - 学习报表子项
  {
    menu_id: 'menu_report_overview',
    feature_id: 'report_mgmt',
    menu_name: '报表概览',
    menu_name_i18n: {
      'zh-CN': '报表概览',
      'en-US': 'Report Overview'
    },
    menu_type: 'function',
    menu_path: '/reports/overview',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_report',
    default_sort_order: 1
  },
  {
    menu_id: 'menu_report_course',
    feature_id: 'report_mgmt',
    menu_name: '课程报表',
    menu_name_i18n: {
      'zh-CN': '课程报表',
      'en-US': 'Course Report'
    },
    menu_type: 'function',
    menu_path: '/reports/course',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_report',
    default_sort_order: 2
  },
  {
    menu_id: 'menu_report_exam',
    feature_id: 'report_mgmt',
    menu_name: '考试报表',
    menu_name_i18n: {
      'zh-CN': '考试报表',
      'en-US': 'Exam Report'
    },
    menu_type: 'function',
    menu_path: '/reports/exam',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_report',
    default_sort_order: 3
  },
  {
    menu_id: 'menu_report_export',
    feature_id: 'report_mgmt',
    menu_name: '报表导出',
    menu_name_i18n: {
      'zh-CN': '报表导出',
      'en-US': 'Report Export'
    },
    menu_type: 'function',
    menu_path: '/reports/export',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_report',
    default_sort_order: 4
  },
  // 一级菜单 - 用户管理
  {
    menu_id: 'menu_users',
    menu_name: '用户管理',
    menu_name_i18n: {
      'zh-CN': '用户管理',
      'en-US': 'Users'
    },
    menu_type: 'group',
    menu_icon: 'Users',
    is_system: false,
    default_sort_order: 3
  },
  {
    menu_id: 'menu_student_mgmt',
    feature_id: 'student_mgmt',
    menu_name: '学员管理',
    menu_name_i18n: {
      'zh-CN': '学员管理',
      'en-US': 'Students'
    },
    menu_type: 'group',
    menu_icon: 'User',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_users',
    default_sort_order: 1
  },
  
  // 三级菜单 - 学员管理子项
  {
    menu_id: 'menu_student_list',
    feature_id: 'student_mgmt',
    menu_name: '学员列表',
    menu_name_i18n: {
      'zh-CN': '学员列表',
      'en-US': 'Student List'
    },
    menu_type: 'function',
    menu_path: '/students/list',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_student_mgmt',
    default_sort_order: 1
  },
  {
    menu_id: 'menu_student_import',
    feature_id: 'student_mgmt',
    menu_name: '学员导入',
    menu_name_i18n: {
      'zh-CN': '学员导入',
      'en-US': 'Student Import'
    },
    menu_type: 'function',
    menu_path: '/students/import',
    is_system: false,
    required_permission: 'create',
    parent_menu_id: 'menu_student_mgmt',
    default_sort_order: 2
  },
  {
    menu_id: 'menu_student_group',
    feature_id: 'student_mgmt',
    menu_name: '学员分组',
    menu_name_i18n: {
      'zh-CN': '学员分组',
      'en-US': 'Student Groups'
    },
    menu_type: 'function',
    menu_path: '/students/group',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_student_mgmt',
    default_sort_order: 3
  },
  {
    menu_id: 'menu_student_cert',
    feature_id: 'student_mgmt',
    menu_name: '学员证书',
    menu_name_i18n: {
      'zh-CN': '学员证书',
      'en-US': 'Student Certificates'
    },
    menu_type: 'function',
    menu_path: '/students/certificates',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_student_mgmt',
    default_sort_order: 4
  },
  // 一级菜单 - 系统管理
  {
    menu_id: 'menu_system_mgmt',
    menu_name: '系统设置',
    menu_name_i18n: {
      'zh-CN': '系统设置',
      'en-US': 'System Settings'
    },
    menu_type: 'group',
    menu_icon: 'Settings',
    is_system: true,
    default_sort_order: 999
  },
  
  // 二级菜单 - 企业自定义
  {
    menu_id: 'menu_enterprise_custom',
    menu_name: '企业自定义',
    menu_name_i18n: {
      'zh-CN': '企业自定义',
      'en-US': 'Enterprise Customization'
    },
    menu_type: 'group',
    menu_icon: 'Building2',
    is_system: true,
    parent_menu_id: 'menu_system_mgmt',
    default_sort_order: 1
  },
  
  // 三级菜单 - 自定义门户
  {
    menu_id: 'menu_custom_portal',
    menu_name: '自定义门户',
    menu_name_i18n: {
      'zh-CN': '自定义门户',
      'en-US': 'Custom Portal'
    },
    menu_type: 'group',
    menu_icon: 'Layout',
    is_system: true,
    parent_menu_id: 'menu_enterprise_custom',
    default_sort_order: 1
  },
  
  // 四级菜单 - 移动端门户
  {
    menu_id: 'menu_mobile_portal',
    menu_name: '移动端门户',
    menu_name_i18n: {
      'zh-CN': '移动端门户',
      'en-US': 'Mobile Portal'
    },
    menu_type: 'function',
    menu_path: '/system/portal/mobile',
    menu_icon: 'Smartphone',
    is_system: true,
    parent_menu_id: 'menu_custom_portal',
    default_sort_order: 1
  },
  
  // 四级菜单 - PC端门户
  {
    menu_id: 'menu_pc_portal',
    menu_name: 'PC端门户',
    menu_name_i18n: {
      'zh-CN': 'PC端门户',
      'en-US': 'PC Portal'
    },
    menu_type: 'function',
    menu_path: '/system/portal/pc',
    menu_icon: 'Monitor',
    is_system: true,
    parent_menu_id: 'menu_custom_portal',
    default_sort_order: 2
  },
  
  // 三级菜单 - 自定义菜单
  {
    menu_id: 'menu_custom_menu',
    menu_name: '自定义菜单',
    menu_name_i18n: {
      'zh-CN': '自定义菜单',
      'en-US': 'Custom Menu'
    },
    menu_type: 'function',
    menu_path: '/menu-config',
    menu_icon: 'Menu',
    is_system: true,
    parent_menu_id: 'menu_enterprise_custom',
    default_sort_order: 2
  },
  
  // 三级菜单 - 自定义报表
  {
    menu_id: 'menu_custom_report',
    menu_name: '自定义报表',
    menu_name_i18n: {
      'zh-CN': '自定义报表',
      'en-US': 'Custom Report'
    },
    menu_type: 'function',
    menu_path: '/system/custom-report',
    menu_icon: 'FileBarChart',
    is_system: true,
    parent_menu_id: 'menu_enterprise_custom',
    default_sort_order: 3
  },

  // 一级菜单 - 管理平台
  {
    menu_id: 'menu_management_platform',
    menu_name: '管理平台',
    menu_name_i18n: {
      'zh-CN': '管理平台',
      'en-US': 'Management Platform'
    },
    menu_type: 'group',
    menu_icon: 'Building2',
    is_system: true,
    default_sort_order: 1000
  },

  // 二级菜单 - 全局配置
  {
    menu_id: 'menu_platform_global_config',
    menu_name: '全局配置',
    menu_name_i18n: {
      'zh-CN': '全局配置',
      'en-US': 'Global Configuration'
    },
    menu_type: 'group',
    menu_icon: 'Settings',
    is_system: true,
    parent_menu_id: 'menu_management_platform',
    default_sort_order: 1
  },

  // 三级菜单 - 全局配置子项
  {
    menu_id: 'menu_platform_global_config_detail',
    menu_name: '全局配置',
    menu_name_i18n: {
      'zh-CN': '全局配置',
      'en-US': 'Global Configuration'
    },
    menu_type: 'function',
    menu_path: '/platform/global-config',
    is_system: true,
    parent_menu_id: 'menu_platform_global_config',
    default_sort_order: 1
  },
  {
    menu_id: 'menu_platform_multi_company_config',
    menu_name: '多公司配置',
    menu_name_i18n: {
      'zh-CN': '多公司配置',
      'en-US': 'Multi-company Configuration'
    },
    menu_type: 'function',
    menu_path: '/platform/multi-company-config',
    is_system: true,
    parent_menu_id: 'menu_platform_global_config',
    default_sort_order: 2
  },
  {
    menu_id: 'menu_platform_menu_management',
    menu_name: '菜单管理',
    menu_name_i18n: {
      'zh-CN': '菜单管理',
      'en-US': 'Menu Management'
    },
    menu_type: 'function',
    menu_path: '/platform/menu-management',
    is_system: true,
    parent_menu_id: 'menu_platform_global_config',
    default_sort_order: 3
  },
  {
    menu_id: 'menu_platform_notification_settings',
    menu_name: '通知设置',
    menu_name_i18n: {
      'zh-CN': '通知设置',
      'en-US': 'Notification Settings'
    },
    menu_type: 'function',
    menu_path: '/platform/notification-settings',
    is_system: true,
    parent_menu_id: 'menu_platform_global_config',
    default_sort_order: 4
  }
];

// 默认租户菜单配置
export const mockTenantMenuConfig: TenantMenuConfig = {
  tenant_id: 'tenant_demo',
  menu_tree: {
    children: [
      {
        menu_id: 'menu_training',
        is_visible: true,
        sort_order: 1,
        custom_name_i18n: null,
        custom_icon: null,
        children: [
          {
            menu_id: 'menu_course_mgmt',
            is_visible: true,
            sort_order: 1,
            custom_name_i18n: null,
            custom_icon: null,
            children: [
              {
                menu_id: 'menu_course_list',
                is_visible: true,
                sort_order: 1,
                custom_name_i18n: null,
                custom_icon: null,
                children: [
                  {
                    menu_id: 'menu_course_all',
                    is_visible: true,
                    sort_order: 1,
                    custom_name_i18n: null,
                    custom_icon: null,
                    children: []
                  },
                  {
                    menu_id: 'menu_course_online',
                    is_visible: true,
                    sort_order: 2,
                    custom_name_i18n: null,
                    custom_icon: null,
                    children: []
                  },
                  {
                    menu_id: 'menu_course_offline',
                    is_visible: true,
                    sort_order: 3,
                    custom_name_i18n: null,
                    custom_icon: null,
                    children: []
                  },
                  {
                    menu_id: 'menu_course_favorite',
                    is_visible: true,
                    sort_order: 4,
                    custom_name_i18n: null,
                    custom_icon: null,
                    children: []
                  }
                ]
              },
              {
                menu_id: 'menu_course_create',
                is_visible: true,
                sort_order: 2,
                custom_name_i18n: null,
                custom_icon: null,
                children: []
              },
              {
                menu_id: 'menu_course_category',
                is_visible: true,
                sort_order: 3,
                custom_name_i18n: null,
                custom_icon: null,
                children: []
              }
            ]
          },
          {
            menu_id: 'menu_learning_center',
            is_visible: true,
            sort_order: 2,
            custom_name_i18n: null,
            custom_icon: null,
            children: [
              {
                menu_id: 'menu_practice_mgmt',
                is_visible: true,
                sort_order: 1,
                custom_name_i18n: null,
                custom_icon: null,
                children: [
                  {
                    menu_id: 'menu_exercise_mgmt',
                    is_visible: true,
                    sort_order: 1,
                    custom_name_i18n: null,
                    custom_icon: null,
                    children: []
                  },
                  {
                    menu_id: 'menu_exercise_import',
                    is_visible: true,
                    sort_order: 2,
                    custom_name_i18n: null,
                    custom_icon: null,
                    children: []
                  },
                  {
                    menu_id: 'menu_exercise_bank',
                    is_visible: true,
                    sort_order: 3,
                    custom_name_i18n: null,
                    custom_icon: null,
                    children: []
                  }
                ]
              },
              {
                menu_id: 'menu_homework',
                is_visible: true,
                sort_order: 2,
                custom_name_i18n: null,
                custom_icon: null,
                children: []
              },
              {
                menu_id: 'menu_learning_record',
                is_visible: true,
                sort_order: 3,
                custom_name_i18n: null,
                custom_icon: null,
                children: []
              },
              {
                menu_id: 'menu_learning_stats',
                is_visible: true,
                sort_order: 4,
                custom_name_i18n: null,
                custom_icon: null,
                children: [
                  {
                    menu_id: 'menu_stats_overview',
                    is_visible: true,
                    sort_order: 1,
                    custom_name_i18n: null,
                    custom_icon: null,
                    children: []
                  },
                  {
                    menu_id: 'menu_stats_progress',
                    is_visible: true,
                    sort_order: 2,
                    custom_name_i18n: null,
                    custom_icon: null,
                    children: []
                  },
                  {
                    menu_id: 'menu_stats_ranking',
                    is_visible: true,
                    sort_order: 3,
                    custom_name_i18n: null,
                    custom_icon: null,
                    children: []
                  }
                ]
              }
            ]
          },
          {
            menu_id: 'menu_exam_center',
            is_visible: true,
            sort_order: 3,
            custom_name_i18n: null,
            custom_icon: null,
            children: [
              {
                menu_id: 'menu_exam_mgmt',
                is_visible: true,
                sort_order: 1,
                custom_name_i18n: null,
                custom_icon: null,
                children: [
                  {
                    menu_id: 'menu_exam_list',
                    is_visible: true,
                    sort_order: 1,
                    custom_name_i18n: null,
                    custom_icon: null,
                    children: []
                  },
                  {
                    menu_id: 'menu_exam_create',
                    is_visible: true,
                    sort_order: 2,
                    custom_name_i18n: null,
                    custom_icon: null,
                    children: []
                  },
                  {
                    menu_id: 'menu_exam_signup',
                    is_visible: true,
                    sort_order: 3,
                    custom_name_i18n: null,
                    custom_icon: null,
                    children: []
                  }
                ]
              },
              {
                menu_id: 'menu_grade_mgmt',
                is_visible: true,
                sort_order: 2,
                custom_name_i18n: null,
                custom_icon: null,
                children: []
              }
            ]
          },
          {
            menu_id: 'menu_training_plan',
            is_visible: true,
            sort_order: 4,
            custom_name_i18n: null,
            custom_icon: null,
            children: []
          }
        ]
      },
      {
        menu_id: 'menu_data',
        is_visible: true,
        sort_order: 2,
        custom_name_i18n: null,
        custom_icon: null,
        children: [
          {
            menu_id: 'menu_report',
            is_visible: true,
            sort_order: 1,
            custom_name_i18n: null,
            custom_icon: null,
            children: []
          }
        ]
      },
      {
        menu_id: 'menu_users',
        is_visible: true,
        sort_order: 3,
        custom_name_i18n: null,
        custom_icon: null,
        children: [
          {
            menu_id: 'menu_student_list',
            is_visible: true,
            sort_order: 1,
            custom_name_i18n: null,
            custom_icon: null,
            children: []
          }
        ]
      },
      {
        menu_id: 'menu_system_mgmt',
        is_visible: true,
        sort_order: 999,
        custom_name_i18n: null,
        custom_icon: null,
        children: [
          {
            menu_id: 'menu_enterprise_custom',
            is_visible: true,
            sort_order: 1,
            custom_name_i18n: null,
            custom_icon: null,
            children: [
              {
                menu_id: 'menu_custom_portal',
                is_visible: true,
                sort_order: 1,
                custom_name_i18n: null,
                custom_icon: null,
                children: [
                  {
                    menu_id: 'menu_mobile_portal',
                    is_visible: true,
                    sort_order: 1,
                    custom_name_i18n: null,
                    custom_icon: null,
                    children: []
                  },
                  {
                    menu_id: 'menu_pc_portal',
                    is_visible: true,
                    sort_order: 2,
                    custom_name_i18n: null,
                    custom_icon: null,
                    children: []
                  }
                ]
              },
              {
                menu_id: 'menu_custom_menu',
                is_visible: true,
                sort_order: 2,
                custom_name_i18n: null,
                custom_icon: null,
                children: []
              },
              {
                menu_id: 'menu_custom_report',
                is_visible: true,
                sort_order: 3,
                custom_name_i18n: null,
                custom_icon: null,
                children: []
              }
            ]
          }
        ]
      },
      {
        menu_id: 'menu_management_platform',
        is_visible: true,
        sort_order: 1000,
        custom_name_i18n: null,
        custom_icon: null,
        children: [
          {
            menu_id: 'menu_platform_global_config',
            is_visible: true,
            sort_order: 1,
            custom_name_i18n: null,
            custom_icon: null,
            children: [
              {
                menu_id: 'menu_platform_global_config_detail',
                is_visible: true,
                sort_order: 1,
                custom_name_i18n: null,
                custom_icon: null,
                children: []
              },
              {
                menu_id: 'menu_platform_multi_company_config',
                is_visible: true,
                sort_order: 2,
                custom_name_i18n: null,
                custom_icon: null,
                children: []
              },
              {
                menu_id: 'menu_platform_menu_management',
                is_visible: true,
                sort_order: 3,
                custom_name_i18n: null,
                custom_icon: null,
                children: []
              },
              {
                menu_id: 'menu_platform_notification_settings',
                is_visible: true,
                sort_order: 4,
                custom_name_i18n: null,
                custom_icon: null,
                children: []
              }
            ]
          }
        ]
      }
    ]
  },
  updated_at: '2024-01-01T00:00:00Z',
  updated_by: 'admin'
};

// 模拟用户权限
export const mockUserPermission: UserPermission = {
  user_id: 'user_001',
  tenant_id: 'tenant_demo',
  role_id: 'role_trainer',
  features: {
    'course_mgmt': ['use', 'create', 'edit'],
    'exam_mgmt': ['use', 'create'],
    'homework_mgmt': ['use'],
    'report_mgmt': ['use'],
    'student_mgmt': ['use']
  }
};

// 模拟可用菜单池（基于已购功能生成）
export function generateAvailableMenus(
  systemMenus: SystemMenu[], 
  tenantConfig: TenantMenuConfig
): AvailableMenuItem[] {
  // 获取已添加的菜单ID
  const addedMenuIds = new Set<string>();
  const collectMenuIds = (nodes: typeof tenantConfig.menu_tree.children) => {
    nodes.forEach(node => {
      addedMenuIds.add(node.menu_id);
      if (node.children) {
        collectMenuIds(node.children);
      }
    });
  };
  collectMenuIds(tenantConfig.menu_tree.children);

  // 过滤出业务菜单（非系统级菜单）
  return systemMenus
    .filter(menu => !menu.is_system)
    .map(menu => {
      const feature = mockFeatures.find(f => f.feature_id === menu.feature_id);
      return {
        menu_id: menu.menu_id,
        menu_name: menu.menu_name,
        menu_name_i18n: menu.menu_name_i18n,
        menu_type: menu.menu_type,
        menu_icon: menu.menu_icon,
        feature_id: menu.feature_id,
        feature_name: feature?.feature_name,
        module_name: menu.parent_menu_id ? '培训管理' : undefined,
        description: feature?.description,
        is_added: addedMenuIds.has(menu.menu_id)
      };
    });
}

// 模拟配置历史
export const mockConfigHistory: MenuConfigHistory[] = [
  {
    history_id: 'history_001',
    tenant_id: 'tenant_demo',
    snapshot: mockTenantMenuConfig.menu_tree,
    operation_type: 'create',
    created_at: '2024-01-01T00:00:00Z',
    created_by: 'admin'
  }
];

const menuDesignerMeta: Record<string, Partial<DesignerSystemMenu>> = {
  menu_course_mgmt: { application_name: '培训应用', pool_item: true },
  menu_course_list: { application_name: '培训应用', pool_item: true },
  menu_learning_center: { application_name: '培训应用', pool_item: true },
  menu_homework_mgmt: { application_name: '作业', pool_item: true },
  menu_training_plan_group: { application_name: '培训应用', pool_item: true },
  menu_exam_mgmt: { application_name: '考试', pool_item: true },
  menu_grade_mgmt: { application_name: '考试', pool_item: true },
  menu_learning_stats: { application_name: '数据应用', pool_item: true },
  menu_report: { application_name: '数据应用', pool_item: true },
  menu_student_mgmt: { application_name: '组织应用', pool_item: true },
  menu_signup_mgmt: { application_name: '报名应用', pool_item: true },
  menu_certificate_mgmt: { application_name: '证书', pool_item: true }
};

const extraDesignerMenus: DesignerSystemMenu[] = [
  {
    menu_id: 'menu_certificate_mgmt',
    feature_id: 'certificate_mgmt',
    menu_name: '证书管理',
    menu_name_i18n: {
      'zh-CN': '证书管理',
      'en-US': 'Certificate Management'
    },
    menu_type: 'group',
    menu_icon: 'BadgeCheck',
    is_system: false,
    default_sort_order: 5,
    application_name: '证书',
    pool_item: true,
    release_tag: 'NEW'
  },
  {
    menu_id: 'menu_certificate_list',
    feature_id: 'certificate_mgmt',
    menu_name: '证书列表',
    menu_name_i18n: {
      'zh-CN': '证书列表',
      'en-US': 'Certificate List'
    },
    menu_type: 'function',
    menu_path: '/certificates/list',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_certificate_mgmt',
    default_sort_order: 1,
    application_name: '证书',
    pool_item: true
  },
  {
    menu_id: 'menu_certificate_issue',
    feature_id: 'certificate_mgmt',
    menu_name: '颁发证书',
    menu_name_i18n: {
      'zh-CN': '颁发证书',
      'en-US': 'Issue Certificate'
    },
    menu_type: 'function',
    menu_path: '/certificates/issue',
    is_system: false,
    required_permission: 'create',
    parent_menu_id: 'menu_certificate_mgmt',
    default_sort_order: 2,
    application_name: '证书',
    pool_item: true
  },
  {
    menu_id: 'menu_certificate_template',
    feature_id: 'certificate_mgmt',
    menu_name: '证书模板',
    menu_name_i18n: {
      'zh-CN': '证书模板',
      'en-US': 'Certificate Template'
    },
    menu_type: 'function',
    menu_path: '/certificates/template',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_certificate_mgmt',
    default_sort_order: 3,
    application_name: '证书',
    pool_item: true
  },
  {
    menu_id: 'menu_certificate_verify',
    feature_id: 'certificate_mgmt',
    menu_name: '证书验证',
    menu_name_i18n: {
      'zh-CN': '证书验证',
      'en-US': 'Certificate Verify'
    },
    menu_type: 'function',
    menu_path: '/certificates/verify',
    is_system: false,
    required_permission: 'use',
    parent_menu_id: 'menu_certificate_mgmt',
    default_sort_order: 4,
    application_name: '证书',
    pool_item: true
  }
,
  // 文件
  {
    menu_id: 'menu_file_mgmt', feature_id: 'file_mgmt', parent_menu_id: 'menu_training',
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



  // 项目地图
  {
    menu_id: 'menu_project_map', feature_id: 'project_map', parent_menu_id: 'menu_training',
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
,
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

  ,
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
];

export const mockMenuDesignerSystemMenus: DesignerSystemMenu[] = [
  ...mockSystemMenus.map((menu) => ({
    ...menu,
    ...menuDesignerMeta[menu.menu_id]
  })),
  ...extraDesignerMenus
];

export const mockMenuDesignerRoles: Record<string, RolePreviewDefinition> = {
  admin: {
    role_name: '管理员',
    permissions: {
      course_mgmt: ['use', 'create', 'edit', 'delete'],
      exam_mgmt: ['use', 'create', 'edit', 'delete'],
      homework_mgmt: ['use', 'create', 'edit'],
      signup_mgmt: ['use', 'create'],
      training_plan: ['use', 'create'],
      report_mgmt: ['use', 'export'],
      student_mgmt: ['use', 'edit'],
      certificate_mgmt: ['use', 'create']
    }
  },
  teacher: {
    role_name: '老师',
    permissions: {
      course_mgmt: ['use'],
      exam_mgmt: ['use'],
      homework_mgmt: ['use', 'create'],
      signup_mgmt: ['use'],
      training_plan: ['use'],
      report_mgmt: ['use']
    }
  },
  student: {
    role_name: '学员',
    permissions: {
      course_mgmt: ['use'],
      exam_mgmt: ['use']
    }
  }
};

export const mockMenuDesignerPages = mockMenuDesignerSystemMenus
  .filter((menu) => Boolean(menu.menu_path))
  .map((menu) => ({
    id: menu.menu_id,
    label: menu.menu_name,
    path: menu.menu_path as string
  }));

const trainingCenterNode: DesignerNode = {
  menu_id: 'custom_group_training_center',
  menu_type: 'group',
  custom_name_i18n: { 'zh-CN': '培训中心' },
  custom_icon: 'GraduationCap',
  custom_path: null,
  is_visible: true,
  sort_order: 1,
  visible_role_ids: ['admin', 'teacher', 'student'],
  children: [
    createMenuNodeFromTemplate(mockMenuDesignerSystemMenus, 'menu_course_mgmt'),
    createMenuNodeFromTemplate(mockMenuDesignerSystemMenus, 'menu_exam_mgmt'),
    createMenuNodeFromTemplate(mockMenuDesignerSystemMenus, 'menu_homework_mgmt'),
    createMenuNodeFromTemplate(mockMenuDesignerSystemMenus, 'menu_training_plan_group'),
    createMenuNodeFromTemplate(mockMenuDesignerSystemMenus, 'menu_signup_mgmt'),
    createMenuNodeFromTemplate(mockMenuDesignerSystemMenus, 'menu_certificate_mgmt')
  ]
};

const dataCenterNode: DesignerNode = {
  menu_id: 'custom_group_data_center',
  menu_type: 'group',
  custom_name_i18n: { 'zh-CN': '数据中心' },
  custom_icon: 'PanelsTopLeft',
  custom_path: null,
  is_visible: true,
  sort_order: 2,
  visible_role_ids: ['admin', 'teacher'],
  children: [
    createMenuNodeFromTemplate(mockMenuDesignerSystemMenus, 'menu_learning_stats'),
    createMenuNodeFromTemplate(mockMenuDesignerSystemMenus, 'menu_report')
  ]
};

const orgNode = createMenuNodeFromTemplate(mockMenuDesignerSystemMenus, 'menu_student_mgmt');
orgNode.visible_role_ids = ['admin'];

const platformDefaultMenuTree = {
  children: [
    trainingCenterNode,
    dataCenterNode,
    {
      ...orgNode,
      sort_order: 3
    }
  ]
};

function collectTreeMenuIds(tree: { children: DesignerNode[] }) {
  const ids = new Set<string>();

  const visit = (nodes: DesignerNode[]) => {
    nodes.forEach((node) => {
      ids.add(node.menu_id);
      visit(node.children as DesignerNode[]);
    });
  };

  visit(tree.children);
  return ids;
}

const platformPresetPoolIds = Array.from(collectTreeMenuIds(platformDefaultMenuTree)).concat([
  'menu_grade_mgmt',
  'menu_certificate_issue',
  'menu_certificate_template',
  'menu_exam_stats_dept',
  'menu_exam_stats_person'
]);

export const mockPlatformMenuPreset: PlatformMenuPreset = {
  pool_menu_ids: platformPresetPoolIds,
  default_menu_tree: platformDefaultMenuTree,
  updated_at: '2026-03-18T00:00:00Z',
  updated_by: 'platform_admin'
};

export const mockMenuDesignerConfig: TenantMenuConfig = {
  tenant_id: 'tenant_demo',
  menu_tree: platformDefaultMenuTree,
  updated_at: mockPlatformMenuPreset.updated_at,
  updated_by: mockPlatformMenuPreset.updated_by
};

export const mockMenuSchemes: MenuScheme[] = [
  {
    scheme_id: 'scheme_admin',
    tenant_id: 'tenant_demo',
    scheme_name: '管理员方案',
    roles: ['admin'],
    priority: 20,
    is_active: true,
    menu_tree: mockPlatformMenuPreset.default_menu_tree,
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
        mockPlatformMenuPreset.default_menu_tree.children[0]
      ]
    },
    updated_at: '2026-03-20T10:00:00Z',
    updated_by: 'admin'
  }
];
