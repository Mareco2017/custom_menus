const fs = require('fs');

let content = fs.readFileSync('src/app/pages/MenuPreview.tsx', 'utf8');

content = content.replace(
  /<div className="w-\[375px\] h-\[667px\] bg-white rounded-3xl shadow-xl overflow-hidden border-8 border-gray-800">/,
  '<div className="w-[375px] h-[667px] bg-white rounded-3xl shadow-xl overflow-hidden border-8 border-gray-800 flex flex-col">'
);

fs.writeFileSync('src/app/pages/MenuPreview.tsx', content);
