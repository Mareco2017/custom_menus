const fs = require('fs');

const editorPath = 'src/app/components/MenuConfig/MenuTreeEditor.tsx';
let editorCode = fs.readFileSync(editorPath, 'utf8');

// 1. TreeNodeRow before DropZone
editorCode = editorCode.replace(/<div className=\{`transition-all \$\{activeDropTarget === dropTargetKey\(\{targetId: node.menu_id, position: 'before'\}\) \? 'py-1 opacity-100' : 'py-0 h-1 opacity-0'\}`\}>\s*<DropZone/g,
`{dragPayload && (
      <div className={\`transition-all \${activeDropTarget === dropTargetKey({targetId: node.menu_id, position: 'before'}) ? 'py-1 opacity-100' : 'py-0 h-1 opacity-0'}\`}>
        <DropZone`);
editorCode = editorCode.replace(/canDropAt=\{canDropAt\}\s*\/>\s*<\/div>\s*<div\s+onClick=\{\(e\)/,
`canDropAt={canDropAt}
        />
      </div>
      )}

      
      <div
        onClick={(e)`);

// 2. TreeNodeRow inside DropZone
editorCode = editorCode.replace(/<div className=\{`transition-all \$\{activeDropTarget === dropTargetKey\(\{targetId: node.menu_id, position: 'inside'\}\) \? 'py-1 opacity-100' : 'py-0 h-1 opacity-0'\}`\}>\s*<DropZone/g,
`{dragPayload && (
              <div className={\`transition-all \${activeDropTarget === dropTargetKey({targetId: node.menu_id, position: 'inside'}) ? 'py-1 opacity-100' : 'py-0 h-1 opacity-0'}\`}>
                <DropZone`);
editorCode = editorCode.replace(/canDropAt=\{canDropAt\}\s*\/>\s*<\/div>\s*<\/div>\s*\)\}\s*<\/div>\s*\)\}/,
`canDropAt={canDropAt}
                />
              </div>
              )}
            </div>
          )}
        </div>
      )}`);

// 3. TreeNodeRow after DropZone
editorCode = editorCode.replace(/<div className=\{`transition-all \$\{activeDropTarget === dropTargetKey\(\{targetId: node.menu_id, position: 'after'\}\) \? 'py-1 opacity-100' : 'py-0 h-1 opacity-0'\}`\}>\s*<DropZone/g,
`{dragPayload && (
      <div className={\`transition-all \${activeDropTarget === dropTargetKey({targetId: node.menu_id, position: 'after'}) ? 'py-1 opacity-100' : 'py-0 h-1 opacity-0'}\`}>
           <DropZone`);
editorCode = editorCode.replace(/canDropAt=\{canDropAt\}\s*\/>\s*<\/div>\s*<\/div>\s*\);\s*\}/,
`canDropAt={canDropAt}
          />
        </div>
      )}
    </div>
  );
}`);

// 4. MenuTreeEditor root-end DropZone
editorCode = editorCode.replace(/<div className=\{`transition-all \$\{activeDropTarget === dropTargetKey\(\{position: 'root-end'\}\) \? 'py-1 mt-2' : 'py-1 mt-2 opacity-0 hover:opacity-100'\}`\}>\s*<DropZone/g,
`{dragPayload && (
            <div className={\`transition-all \${activeDropTarget === dropTargetKey({position: 'root-end'}) ? 'py-1 mt-2' : 'py-1 mt-2 opacity-0 hover:opacity-100'}\`}>
              <DropZone`);
editorCode = editorCode.replace(/canDropAt=\{canDropAt\}\s*\/>\s*<\/div>\s*<\/div>\s*<\/ScrollArea>/,
`canDropAt={canDropAt}
              />
            </div>
            )}
          </div>
        </ScrollArea>`);

fs.writeFileSync(editorPath, editorCode);
console.log('Done fix_all_dropzones');
