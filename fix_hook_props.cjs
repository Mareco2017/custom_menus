const fs = require('fs');

let hookContent = fs.readFileSync('src/app/hooks/useMenuConfig.ts', 'utf8');

hookContent = hookContent.replace(
  `createScheme = useCallback((newName: string, roles: string[] = []) => {`,
  `createScheme = useCallback((newName: string, roles: string[] = [], priority?: number) => {`
);

fs.writeFileSync('src/app/hooks/useMenuConfig.ts', hookContent);
