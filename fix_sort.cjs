const fs = require('fs');
let content = fs.readFileSync('src/app/pages/MenuSchemeList.tsx', 'utf8');

content = content.replace(
  `schemes.sort((a, b) => b.priority - a.priority)`,
  `[...schemes].sort((a, b) => a.priority - b.priority)` // Also spreading to avoid mutating state array
);

fs.writeFileSync('src/app/pages/MenuSchemeList.tsx', content);
