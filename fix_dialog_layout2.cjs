const fs = require('fs');

let content = fs.readFileSync('src/app/pages/MenuSchemeList.tsx', 'utf8');

// The first script changed things to `<span className="text-[#ef6360] mt-1">*</span>`
content = content.replace(/<span className="text-\[#ef6360\] mt-1">\*<\/span>/g, '<span className="text-[#ef6360] font-medium">*</span>');

fs.writeFileSync('src/app/pages/MenuSchemeList.tsx', content);
console.log('Dialog layout fixed 2.');
