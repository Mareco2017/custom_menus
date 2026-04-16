const fs = require('fs');
let file = 'src/app/components/MenuConfig/MenuTreeEditor.tsx';
let content = fs.readFileSync(file, 'utf8');

content = content.replace(
  '<div\n        draggable\n        onDragStart={(event) => {',
  '<div\n        draggable={!isReadOnly}\n        onDragStart={(event) => {\n        if (isReadOnly) return;'
);

fs.writeFileSync(file, content);
console.log('Fixed draggable');
