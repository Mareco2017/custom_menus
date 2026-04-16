const fs = require('fs');

let content = fs.readFileSync('src/app/components/MenuConfig/MenuTreeEditor.tsx', 'utf8');

content = content.replace(
  /<Card className="h-full border-slate-200\/80 bg-white\/90 shadow-\[0_18px_50px_rgba\(15,23,42,0\.06\)\]">/,
  '<Card className="h-full flex flex-col border-slate-200/80 bg-white/90 shadow-[0_18px_50px_rgba(15,23,42,0.06)] overflow-hidden">'
);

// MenuTreeEditor CardContent uses h-[calc(...)] which is a bit hacky. Let's make it flex-1 min-h-0.
content = content.replace(
  /<CardContent className="flex h-full min-h-0 flex-col p-0 h-\[calc\(100%-72px\)\]">/,
  '<CardContent className="flex-1 min-h-0 flex flex-col p-0">'
);

fs.writeFileSync('src/app/components/MenuConfig/MenuTreeEditor.tsx', content);
