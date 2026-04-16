const fs = require('fs');
let content = fs.readFileSync('src/app/pages/MenuConfig.test.tsx', 'utf8');

content = content.replace(
  `import { MenuConfig } from './MenuConfig';`,
  `import { MenuConfig } from './MenuConfig';\nimport { MemoryRouter } from 'react-router';`
);

content = content.replace(
  `render(<MenuConfig />);`,
  `render(<MemoryRouter><MenuConfig /></MemoryRouter>);`
);

// We changed the title in MenuConfig.tsx from "自定义菜单" to "{scheme.scheme_name}". Let's reflect that.
// The default scheme name is "系统默认方案" in mockData.ts
content = content.replace(
  `expect(screen.getByRole('heading', { name: '自定义菜单' })).toBeInTheDocument();`,
  `expect(screen.getByRole('heading', { name: '系统默认方案' })).toBeInTheDocument();`
);

fs.writeFileSync('src/app/pages/MenuConfig.test.tsx', content);
