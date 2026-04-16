const fs = require('fs');

let content = fs.readFileSync('src/app/components/MenuConfig/MenuTreeEditor.tsx', 'utf8');

content = content.replace(/\{level === 0 && \(\n\s*<div className=\{\`transition-all \$\{activeDropTarget === dropTargetKey\(\{targetId: node\.menu_id, position: 'after'\}\) \? 'py-1 opacity-100' : 'py-0 h-1 opacity-0'\}\`\}>\n\s*<DropZone\n\s*label=\{\`放在「\$\{title\}」下方\`\}/g,
`<div className={\`transition-all \${activeDropTarget === dropTargetKey({targetId: node.menu_id, position: 'after'}) ? 'py-1 opacity-100' : 'py-0 h-1 opacity-0'}\`} style={{ paddingLeft: indentMap[level] ?? '0px' }}>
           <DropZone
            label={\`放在「\${title}」下方\`}`);

content = content.replace(/canDropAt=\{canDropAt\}\n\s*\/>\n\s*<\/div>\n\s*\)\}/,
`canDropAt={canDropAt}
          />
        </div>`);

fs.writeFileSync('src/app/components/MenuConfig/MenuTreeEditor.tsx', content);
