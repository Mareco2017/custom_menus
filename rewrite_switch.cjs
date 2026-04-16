const fs = require('fs');

let code = fs.readFileSync('src/app/pages/MenuSchemeList.tsx', 'utf8');

if (!code.includes("import { Switch }")) {
  code = code.replace("import { Checkbox } from '../components/ui/checkbox';", "import { Checkbox } from '../components/ui/checkbox';\nimport { Switch } from '../components/ui/switch';");
}

code = code.replace(
  /<TableCell className="py-5">\s*<span className=\{`text-\[13px\] \$\{scheme\.is_active \? 'text-gray-600' : 'text-gray-400'\}`\}>\s*\{scheme\.is_active \? '启用' : '禁用'\}\s*<\/span>\s*<\/TableCell>/g,
  `<TableCell className="py-5">\n                    <Switch checked={scheme.is_active} onCheckedChange={() => {}} className="data-[state=checked]:bg-[#52b992]" />\n                  </TableCell>`
);

fs.writeFileSync('src/app/pages/MenuSchemeList.tsx', code);
