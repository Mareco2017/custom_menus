const fs = require('fs');
const file = 'src/app/components/MenuConfig/MenuPropertiesPanel.tsx';
let content = fs.readFileSync(file, 'utf8');

// 1. Replace button imports to also import buttonVariants
content = content.replace(
  "import { Button } from '../ui/button';",
  "import { Button, buttonVariants } from '../ui/button';"
);

// 2. Fix multi-language trigger
content = content.replace(
  '<Button type="button" variant="ghost" size="sm" className="h-6 text-xs px-2 text-sky-600 hover:text-sky-700 bg-sky-50 hover:bg-sky-100 rounded-md">',
  '<button type="button" className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "h-6 text-xs px-2 text-sky-600 hover:text-sky-700 bg-sky-50 hover:bg-sky-100 rounded-md")} onClick={() => setLangPickerOpen(true)}>'
);
content = content.replace(
  '配置多语言\n                          </Button>',
  '配置多语言\n                          </button>'
);

// 3. Fix icon picker trigger
content = content.replace(
  '<Button type="button" variant="outline" className="w-full justify-between bg-slate-50 border-slate-200 hover:bg-slate-100 hover:text-slate-900 font-normal">',
  '<button type="button" className={cn(buttonVariants({ variant: "outline" }), "w-full justify-between bg-slate-50 border-slate-200 hover:bg-slate-100 hover:text-slate-900 font-normal")} onClick={() => setIconPickerOpen(true)}>'
);
content = content.replace(
  '<span>{currentIcon}</span>\n                          </div>\n                          <ChevronDown className="h-4 w-4 opacity-50" />\n                        </Button>',
  '<span>{currentIcon}</span>\n                          </div>\n                          <ChevronDown className="h-4 w-4 opacity-50" />\n                        </button>'
);

fs.writeFileSync(file, content);
console.log("Fixed trigger refs!");
