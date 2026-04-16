const fs = require('fs');

let content = fs.readFileSync('src/app/pages/MenuSchemeList.tsx', 'utf8');

// replace createScheme in hook
let hookContent = fs.readFileSync('src/app/hooks/useMenuConfig.ts', 'utf8');
hookContent = hookContent.replace(
  `createScheme(newName: string, roles: string[] = [])`,
  `createScheme(newName: string, roles: string[] = [], priority?: number)`
);
hookContent = hookContent.replace(
  `priority: Math.max(...currentSchemes.map((s) => s.priority), 0) + 1,`,
  `priority: priority !== undefined ? priority : Math.max(...currentSchemes.map((s) => s.priority), 0) + 1,`
);
hookContent = hookContent.replace(
  `copyScheme = useCallback((schemeId: string, newName: string) =>`,
  `copyScheme = useCallback((schemeId: string, newName: string, roles?: string[], priority?: number) =>`
);
hookContent = hookContent.replace(
  `scheme_name: newName,`,
  `scheme_name: newName,\n      roles: roles ?? source.roles,`
);
hookContent = hookContent.replace(
  `priority: Math.max(...currentSchemes.map((s) => s.priority), 0) + 1,`,
  `priority: priority !== undefined ? priority : Math.max(...currentSchemes.map((s) => s.priority), 0) + 1,`
);
fs.writeFileSync('src/app/hooks/useMenuConfig.ts', hookContent);

