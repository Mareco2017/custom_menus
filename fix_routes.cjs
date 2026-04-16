const fs = require('fs');

let content = fs.readFileSync('src/app/routes.tsx', 'utf8');

content = content.replace(
  `import { MenuConfig } from './pages/MenuConfig';`,
  `import { MenuConfig } from './pages/MenuConfig';\nimport { MenuSchemeList } from './pages/MenuSchemeList';`
);

content = content.replace(
  `{ path: 'menu-config', Component: MenuConfig },`,
  `{ path: 'menu-config', Component: MenuSchemeList },\n      { path: 'menu-config/:id', Component: MenuConfig },`
);

fs.writeFileSync('src/app/routes.tsx', content);
