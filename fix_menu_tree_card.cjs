const fs = require('fs');

let content = fs.readFileSync('src/app/components/MenuConfig/MenuTreeEditor.tsx', 'utf8');

content = content.replace(
  /<Card className="h-full flex flex-col border-slate-200\/80 bg-white\/90 shadow-\[0_18px_50px_rgba\(15,23,42,0\.06\)\] overflow-hidden">/,
  '<Card className="flex-1 flex flex-col min-h-0 border-slate-200/80 bg-white/90 shadow-[0_18px_50px_rgba(15,23,42,0.06)] overflow-hidden rounded-none border-none">'
);

fs.writeFileSync('src/app/components/MenuConfig/MenuTreeEditor.tsx', content);
