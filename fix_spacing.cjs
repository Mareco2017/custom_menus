const fs = require('fs');

// Fix MenuTreeEditor
const editorPath = 'src/app/components/MenuConfig/MenuTreeEditor.tsx';
let editorCode = fs.readFileSync(editorPath, 'utf8');

// Rollback CardHeader
editorCode = editorCode.replace('pb-2 px-4 pt-0', 'pb-3 px-4 pt-1');

// Fix root-start DropZone spacing
const rootStartRegex = /<div className=\{`transition-all \$\{activeDropTarget === dropTargetKey\(\{position: 'root-start'\}\) \? 'py-1' : 'py-1 opacity-0 hover:opacity-100'\}`\}>\s*<DropZone isReadOnly=\{isReadOnly\}\s*label="放在这里，成为第一个一级菜单"\s*destination=\{\{ position: 'root-start' \}\}\s*dragPayload=\{dragPayload\}\s*activeDropTarget=\{activeDropTarget\}\s*onDropToTree=\{onDropToTree\}\s*onDropTargetChange=\{onDropTargetChange\}\s*canDropAt=\{canDropAt\}\s*\/>\s*<\/div>/;

if (rootStartRegex.test(editorCode)) {
  editorCode = editorCode.replace(rootStartRegex, 
`{dragPayload && (
              <div className={\`transition-all \${activeDropTarget === dropTargetKey({position: 'root-start'}) ? 'py-1' : 'py-1 opacity-0 hover:opacity-100'}\`}>
                <DropZone isReadOnly={isReadOnly}
                  label="放在这里，成为第一个一级菜单"
                  destination={{ position: 'root-start' }}
                  dragPayload={dragPayload}
                  activeDropTarget={activeDropTarget}
                  onDropToTree={onDropToTree}
                  onDropTargetChange={onDropTargetChange}
                  canDropAt={canDropAt}
                />
              </div>
            )}`);
} else {
  console.log("Regex for root-start failed!");
}

fs.writeFileSync(editorPath, editorCode);

// Fix MenuPropertiesPanel
const panelPath = 'src/app/components/MenuConfig/MenuPropertiesPanel.tsx';
let panelCode = fs.readFileSync(panelPath, 'utf8');

// Rollback CardHeader and p-5
panelCode = panelCode.replace('pb-2 px-4 pt-0', 'pb-3 px-4 pt-1');
panelCode = panelCode.replace('className="px-5 pt-2 pb-10 space-y-8"', 'className="p-5 pb-10 space-y-8"');

fs.writeFileSync(panelPath, panelCode);
console.log('Done fix_spacing');
