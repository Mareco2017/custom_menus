const fs = require('fs');
let content = fs.readFileSync('src/app/components/MainLayout.tsx', 'utf8');

content = content.replace(
  /<main className="flex-1 overflow-auto flex flex-col">/,
  '<main className="flex-1 overflow-hidden flex flex-col min-h-0">'
);

fs.writeFileSync('src/app/components/MainLayout.tsx', content);
