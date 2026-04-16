const fs = require('fs');

let content = fs.readFileSync('src/app/pages/MenuPreview.tsx', 'utf8');

content = content.replace(
  /<div className="h-screen flex flex-col bg-gray-100">/,
  '<div className="flex-1 flex flex-col min-h-0 bg-gray-100">'
);

fs.writeFileSync('src/app/pages/MenuPreview.tsx', content);
