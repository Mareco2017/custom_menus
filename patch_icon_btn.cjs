const fs = require('fs');
const file = 'src/app/components/MenuConfig/MenuPropertiesPanel.tsx';
let content = fs.readFileSync(file, 'utf8');

content = content.replace(
  '<Button variant="outline" className="w-full justify-between bg-slate-50 border-slate-200 hover:bg-slate-100 hover:text-slate-900 font-normal">',
  '<Button type="button" variant="outline" className="w-full justify-between bg-slate-50 border-slate-200 hover:bg-slate-100 hover:text-slate-900 font-normal">'
);

fs.writeFileSync(file, content);
console.log("Icon button patched!");
