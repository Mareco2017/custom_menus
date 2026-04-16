const fs = require('fs');

let content = fs.readFileSync('src/app/pages/MenuSchemeList.tsx', 'utf8');

// The second script changed things to `<span className="text-[#ef6360] font-medium">*</span>`
content = content.replace(/<div className="w-\[120px\] shrink-0 pr-4 flex items-center justify-end gap-1">\s*<span className="text-\[#ef6360\] font-medium">\*<\/span>\s*<Label/g, '<div className="w-[120px] shrink-0 pr-4 flex items-center justify-end">\n                <span className="text-[#ef6360] font-medium mr-1 pt-[2px]">*</span>\n                <Label');

fs.writeFileSync('src/app/pages/MenuSchemeList.tsx', content);
console.log('Asterisk fixed.');
