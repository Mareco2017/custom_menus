const fs = require('fs');
const file = 'src/app/components/MenuConfig/MenuTreeEditor.tsx';
let content = fs.readFileSync(file, 'utf8');

// Also need to disable drag attributes if readOnly
content = content.replace(
  'draggable={true}',
  'draggable={!isReadOnly}'
);

content = content.replace(
  'onDragStart={(e) => {',
  'onDragStart={(e) => {\n        if (isReadOnly) return;'
);

content = content.replace(
  'onDragEnd={onDragEnd}',
  'onDragEnd={() => {\n        if (isReadOnly) return;\n        onDragEnd();\n      }}'
);

// We need to hide the actions (remove, toggle visible) when readOnly
content = content.replace(
  '<div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">',
  '{!isReadOnly && (\n          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">'
);

// And we need to close the tag
content = content.replace(
  '</Button>\n            </>\n          )}\n        </div>\n      </div>',
  '</Button>\n            </>\n          )}\n        </div>\n        )}\n      </div>'
);

// And maybe hide the GripVertical icon entirely when readOnly?
content = content.replace(
  '<GripVertical className="h-4 w-4 text-slate-400 group-hover:text-slate-600" />',
  '{!isReadOnly && <GripVertical className="h-4 w-4 text-slate-400 group-hover:text-slate-600" />}'
);

fs.writeFileSync(file, content);
console.log('Fixed TreeNodeRow actions');
