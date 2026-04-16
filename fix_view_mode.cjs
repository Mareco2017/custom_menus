const fs = require('fs');

const editorFile = 'src/app/components/MenuConfig/MenuTreeEditor.tsx';
let editorContent = fs.readFileSync(editorFile, 'utf8');

// Add isReadOnly to Props
editorContent = editorContent.replace(
  'interface MenuTreeEditorProps {',
  'interface MenuTreeEditorProps {\n  isReadOnly?: boolean;'
);

// Add isReadOnly to MenuTreeEditor
editorContent = editorContent.replace(
  'export function MenuTreeEditor({',
  'export function MenuTreeEditor({\n  isReadOnly = false,'
);

// Pass isReadOnly to TreeNodeRow
editorContent = editorContent.replace(
  '<TreeNodeRow',
  '<TreeNodeRow\n              isReadOnly={isReadOnly}'
);

// Add isReadOnly to TreeNodeRowProps
editorContent = editorContent.replace(
  'interface TreeNodeRowProps {',
  'interface TreeNodeRowProps {\n  isReadOnly?: boolean;'
);

// Add isReadOnly to TreeNodeRow arguments
editorContent = editorContent.replace(
  'function TreeNodeRow({',
  'function TreeNodeRow({\n  isReadOnly = false,'
);

// Pass isReadOnly to child TreeNodeRow
editorContent = editorContent.replace(
  '<TreeNodeRow\n                  key={child.menu_id}',
  '<TreeNodeRow\n                  key={child.menu_id}\n                  isReadOnly={isReadOnly}'
);

// Add isReadOnly logic to MenuTreeEditor
editorContent = editorContent.replace(
  /<Button[^>]*onClick=\{onAddGroup\}[^>]*>[\s\S]*?<\/Button>/g,
  `{!isReadOnly && (
                <Button variant="ghost" size="sm" onClick={onAddGroup} className="text-gray-500 hover:text-sky-600">
                  <FolderPlus className="h-4 w-4 mr-1" />
                  新建分组
                </Button>
              )}`
);

// Hide DropZones if readOnly
editorContent = editorContent.replace(
  'function DropZone({',
  'function DropZone({\n  isReadOnly = false,'
);
editorContent = editorContent.replace(
  'interface DropZoneProps {',
  'interface DropZoneProps {\n  isReadOnly?: boolean;'
);
editorContent = editorContent.replace(
  'if (!isEnabled) {',
  'if (!isEnabled || isReadOnly) {'
);
editorContent = editorContent.replace(
  /<DropZone/g,
  '<DropZone isReadOnly={isReadOnly}'
);

fs.writeFileSync(editorFile, editorContent);

console.log('Updated MenuTreeEditor.tsx');
