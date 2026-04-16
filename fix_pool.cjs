const fs = require('fs');
let content = fs.readFileSync('src/app/components/MenuConfig/MenuPool.tsx', 'utf-8');

content = content.replace("practice_mgmt: '陪练管理',", "practice_script_mgmt: '话术陪练',\n    practice_scenario_mgmt: '情景陪练',\n    practice_record_mgmt: '陪练记录',\n    practice_basic_data: '基础数据',");

content = content.replace(
  "course_mgmt: 1, exam_mgmt: 2, question_mgmt: 3, paper_mgmt: 4, homework_mgmt: 5, file_mgmt: 6, practice_mgmt: 7,",
  "course_mgmt: 1, exam_mgmt: 2, question_mgmt: 3, paper_mgmt: 4, homework_mgmt: 5, file_mgmt: 6, practice_script_mgmt: 7, practice_scenario_mgmt: 8, practice_record_mgmt: 9, practice_basic_data: 10,"
);
content = content.replace(
  "project_map: 8, signup_mgmt: 9, training_plan: 10, report_mgmt: 11, student_mgmt: 12, certificate_mgmt: 13",
  "project_map: 11, signup_mgmt: 12, training_plan: 13, report_mgmt: 14, student_mgmt: 15, certificate_mgmt: 16"
);

fs.writeFileSync('src/app/components/MenuConfig/MenuPool.tsx', content, 'utf-8');
console.log('fixed pool');
