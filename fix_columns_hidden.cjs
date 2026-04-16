const fs = require('fs');

let content = fs.readFileSync('src/app/pages/MenuConfig.tsx', 'utf8');

content = content.replace(
  /<div className="flex-1 flex min-h-0">/,
  '<div className="flex-1 flex min-h-0 overflow-hidden">'
);

fs.writeFileSync('src/app/pages/MenuConfig.tsx', content);
