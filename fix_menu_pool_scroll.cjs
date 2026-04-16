const fs = require('fs');

let content = fs.readFileSync('src/app/components/MenuConfig/MenuPool.tsx', 'utf8');

content = content.replace(
  /<ScrollArea className="flex-1 -mx-2 px-2">/,
  '<ScrollArea className="flex-1 min-h-0 -mx-2 px-2">'
);

fs.writeFileSync('src/app/components/MenuConfig/MenuPool.tsx', content);
