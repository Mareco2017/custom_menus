const fs = require('fs');
const file = 'src/app/components/MenuConfig/MenuPropertiesPanel.tsx';
let content = fs.readFileSync(file, 'utf8');

content = content.replace(
  ' onClick={() => setLangPickerOpen(true)}>',
  '>'
);

content = content.replace(
  ' onClick={() => setIconPickerOpen(true)}>',
  '>'
);

fs.writeFileSync(file, content);
console.log("Cleaned onClick!");
