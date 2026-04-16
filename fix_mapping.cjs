const fs = require('fs');

let content = fs.readFileSync('src/app/pages/MenuSchemeList.tsx', 'utf8');

content = content.replace(
  /\{Object\.values\(mockMenuDesignerRoles\)\.map\(\(role: any\) => \(/g,
  `{Object.entries(mockMenuDesignerRoles).map(([roleId, role]: [string, any]) => (`
);
content = content.replace(/role\.role_id/g, 'roleId');

fs.writeFileSync('src/app/pages/MenuSchemeList.tsx', content);

