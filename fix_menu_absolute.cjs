const fs = require('fs');

let content = fs.readFileSync('src/app/pages/MenuConfig.tsx', 'utf8');

// Replace the root wrapper to use absolute inset-0 to absolutely bound it and prevent parent scrolling
content = content.replace(
  /<div className="flex-1 flex flex-col min-h-0 bg-gray-50">/,
  '<div className="absolute inset-0 flex flex-col bg-gray-50">'
);

fs.writeFileSync('src/app/pages/MenuConfig.tsx', content);
