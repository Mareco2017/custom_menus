const fs = require('fs');
const file = 'src/app/components/MenuConfig/MenuPropertiesPanel.tsx';
let content = fs.readFileSync(file, 'utf8');

// 1. Add state
content = content.replace(
  'const [iconPickerOpen, setIconPickerOpen] = useState(false);',
  'const [iconPickerOpen, setIconPickerOpen] = useState(false);\n  const [langPickerOpen, setLangPickerOpen] = useState(false);'
);

// 2. Add open/onOpenChange and type="button"
content = content.replace(
  '<Popover>',
  '<Popover open={langPickerOpen} onOpenChange={setLangPickerOpen}>'
);

content = content.replace(
  '<Button variant="ghost" size="sm" className="h-6 text-xs px-2 text-sky-600 hover:text-sky-700 bg-sky-50 hover:bg-sky-100 rounded-md">',
  '<Button type="button" variant="ghost" size="sm" className="h-6 text-xs px-2 text-sky-600 hover:text-sky-700 bg-sky-50 hover:bg-sky-100 rounded-md">'
);

fs.writeFileSync(file, content);
console.log("Popover patched!");
