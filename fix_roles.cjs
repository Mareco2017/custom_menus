const fs = require('fs');

const mockRolesStr = `import { mockMenuDesignerRoles } from '../data/mockData';`;

let content = fs.readFileSync('src/app/pages/MenuSchemeList.tsx', 'utf8');

if (!content.includes('mockMenuDesignerRoles')) {
  content = content.replace(
    `import { Input } from '../components/ui/input';`,
    `import { Input } from '../components/ui/input';\n${mockRolesStr}`
  );

  content = content.replace(
    `scheme.roles.join(', ')`,
    `scheme.roles.map(r => mockMenuDesignerRoles[r]?.role_name || r).join(', ')`
  );
  
  fs.writeFileSync('src/app/pages/MenuSchemeList.tsx', content);
}
