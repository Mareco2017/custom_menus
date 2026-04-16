const fs = require('fs');

let content = fs.readFileSync('src/app/pages/MenuConfig.tsx', 'utf8');

content = content.replace(
  /<div className="w-\[280px\] flex-shrink-0 border-r border-gray-200 bg-white">/,
  '<div className="w-[280px] flex-shrink-0 border-r border-gray-200 bg-white flex flex-col min-h-0">'
);

content = content.replace(
  /<div className="flex-1 min-w-0 border-r border-gray-200 bg-white">/,
  '<div className="flex-1 min-w-0 border-r border-gray-200 bg-white flex flex-col min-h-0">'
);

content = content.replace(
  /<div className="flex-1 min-w-0 bg-white">/,
  '<div className="flex-1 min-w-0 bg-white flex flex-col min-h-0">'
);

fs.writeFileSync('src/app/pages/MenuConfig.tsx', content);
