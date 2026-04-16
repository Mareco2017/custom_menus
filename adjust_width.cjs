const fs = require('fs');

let content = fs.readFileSync('src/app/pages/MenuConfig.tsx', 'utf8');

// Replace the right panel class
content = content.replace(
  /<div className="w-\[300px\] flex-shrink-0 bg-white">/,
  '<div className="flex-1 min-w-0 bg-white">'
);

fs.writeFileSync('src/app/pages/MenuConfig.tsx', content);
