const fs = require('fs');
let content = fs.readFileSync('src/app/components/MenuConfig/MenuTreeEditor.tsx', 'utf8');

content = content.replace(
  /import \{ useState \} from 'react';/,
  "import { useState, useEffect } from 'react';"
);

// Add props to TreeNodeRowProps
content = content.replace(
  /canDropAt: \(destination: InsertDestination\) => boolean;\n\}/,
  `canDropAt: (destination: InsertDestination) => boolean;
  expandAllCounter: number;
  collapseAllCounter: number;
}`
);

// Destructure new props in TreeNodeRow
content = content.replace(
  /canDropAt\n\}: TreeNodeRowProps\) \{/,
  `canDropAt,
  expandAllCounter,
  collapseAllCounter
}: TreeNodeRowProps) {`
);

// Add useEffects in TreeNodeRow
content = content.replace(
  /const \[isExpanded, setIsExpanded\] = useState\(true\);/,
  `const [isExpanded, setIsExpanded] = useState(true);

  useEffect(() => {
    if (expandAllCounter > 0) setIsExpanded(true);
  }, [expandAllCounter]);

  useEffect(() => {
    if (collapseAllCounter > 0) setIsExpanded(false);
  }, [collapseAllCounter]);`
);

// Pass props recursively in TreeNodeRow
content = content.replace(
  /<TreeNodeRow\n\s*key=\{child\.menu_id\}/g,
  `<TreeNodeRow
                  key={child.menu_id}
                  expandAllCounter={expandAllCounter}
                  collapseAllCounter={collapseAllCounter}`
);

// Add state and buttons in MenuTreeEditor
content = content.replace(
  /export function MenuTreeEditor\(\{[\s\S]*?canDropAt\n\}: MenuTreeEditorProps\) \{/,
  `export function MenuTreeEditor({
  menuTree,
  selectedMenuId,
  systemMenus,
  dragPayload,
  activeDropTarget,
  onSelect,
  onAddGroup,
  onDropToTree,
  onDeleteDrop,
  onRemoveMenu,
  onToggleVisible,
  onTreeDragStart,
  onDragEnd,
  onDropTargetChange,
  canDropAt
}: MenuTreeEditorProps) {
  const [expandAllCounter, setExpandAllCounter] = useState(0);
  const [collapseAllCounter, setCollapseAllCounter] = useState(0);`
);

// Pass props from MenuTreeEditor to TreeNodeRow
content = content.replace(
  /<TreeNodeRow\n\s*key=\{node\.menu_id\}/g,
  `<TreeNodeRow
                  key={node.menu_id}
                  expandAllCounter={expandAllCounter}
                  collapseAllCounter={collapseAllCounter}`
);

// Add buttons in CardHeader
content = content.replace(
  /<Button onClick=\{onAddGroup\} className="bg-slate-900 text-white hover:bg-slate-800 h-8 text-xs px-3">\n\s*<FolderPlus className="h-3\.5 w-3\.5 mr-1" \/>\n\s*新建分组\n\s*<\/Button>/,
  `<div className="flex items-center gap-2">
            <Button variant="outline" onClick={() => setExpandAllCounter(c => c + 1)} className="h-8 text-xs px-3 text-slate-600 bg-white hover:bg-slate-50 border-slate-200">
              全部展开
            </Button>
            <Button variant="outline" onClick={() => setCollapseAllCounter(c => c + 1)} className="h-8 text-xs px-3 text-slate-600 bg-white hover:bg-slate-50 border-slate-200">
              全部收起
            </Button>
            <Button onClick={onAddGroup} className="bg-slate-900 text-white hover:bg-slate-800 h-8 text-xs px-3 ml-1">
              <FolderPlus className="h-3.5 w-3.5 mr-1" />
              新建分组
            </Button>
          </div>`
);

fs.writeFileSync('src/app/components/MenuConfig/MenuTreeEditor.tsx', content);
