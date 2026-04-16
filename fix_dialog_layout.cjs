const fs = require('fs');

let content = fs.readFileSync('src/app/pages/MenuSchemeList.tsx', 'utf8');

// Replace the label div layout to ensure horizontal alignment
content = content.replace(/<div className="w-\[120px\] shrink-0 text-right pr-4">\s*<span className="text-\[#ef6360\] mr-1">\*<\/span>\s*<Label/g, '<div className="w-[120px] shrink-0 pr-4 flex items-center justify-end gap-1">\n                <span className="text-[#ef6360] mt-1">*</span>\n                <Label');

// Also fix labels without the star
content = content.replace(/<div className="w-\[120px\] shrink-0 text-right pr-4">\s*<Label/g, '<div className="w-[120px] shrink-0 pr-4 flex items-center justify-end">\n                <Label');

// Change "开放对象角色" to "开放对象"
content = content.replace(/开放对象角色/g, '开放对象');

// Change "请搜索开放对象" to "请选择开放对象"
content = content.replace(/请搜索开放对象/g, '请选择开放对象');

fs.writeFileSync('src/app/pages/MenuSchemeList.tsx', content);
console.log('Dialog layout fixed.');
