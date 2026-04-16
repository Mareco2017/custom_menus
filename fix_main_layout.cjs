const fs = require('fs');

let content = fs.readFileSync('src/app/components/MainLayout.tsx', 'utf8');

content = content.replace(
  /<div className="flex-1 overflow-auto">\n\s*<Outlet \/>\n\s*<\/div>/,
  `<div className="flex-1 overflow-auto relative flex flex-col min-h-0">\n              <Outlet />\n            </div>`
);

fs.writeFileSync('src/app/components/MainLayout.tsx', content);
