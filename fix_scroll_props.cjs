const fs = require('fs');

let content = fs.readFileSync('src/app/components/MenuConfig/MenuPropertiesPanel.tsx', 'utf8');

content = content.replace(
  /<ScrollArea className="h-full">/g,
  '<ScrollArea className="flex-1 min-h-0">'
);

fs.writeFileSync('src/app/components/MenuConfig/MenuPropertiesPanel.tsx', content);
