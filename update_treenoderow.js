const fs = require('fs');
let content = fs.readFileSync('src/app/components/MenuConfig/MenuTreeEditor.tsx', 'utf8');

content = content.replace("import { Eye, EyeOff, FolderPlus, GripVertical, Layers3, Trash2 } from 'lucide-react';", 
"import { Eye, EyeOff, FolderPlus, GripVertical, Layers3, Trash2, ChevronRight, ChevronDown } from 'lucide-react';\nimport { useState } from 'react';");

content = content.replace(
  /function TreeNodeRow\(\{[\s\S]*?canDropAt\n\}: TreeNodeRowProps\) \{[\s\S]*?const subtitle =[\s\S]*?;/,
  `function TreeNodeRow({
  node,
  level,
  selectedMenuId,
  systemMenuMap,
  dragPayload,
  activeDropTarget,
  onSelect,
  onDropToTree,
  onRemoveMenu,
  onToggleVisible,
  onTreeDragStart,
  onDragEnd,
  onDropTargetChange,
  canDropAt
}: TreeNodeRowProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const systemMenu = systemMenuMap.get(node.menu_id);
  const sourceLabel = systemMenu ? '系统' : '自定义';
  const isGroup = (node.menu_type ?? systemMenu?.menu_type) === 'group';
  const isSelected = selectedMenuId === node.menu_id;
  const Icon = getMenuIcon(node.custom_icon ?? systemMenu?.menu_icon);
  const title = resolveNodeName(node, systemMenu);
  const subtitle =
    node.custom_path ||
    systemMenu?.menu_path ||
    (isGroup ? \`\${node.children.length} 个子菜单\` : '未关联页面');`
);

content = content.replace(
  /<div className="space-y-2" style=\{\{ paddingLeft: \`\$\{level \* 18\}px\` \}\}>/g,
  `<div className="space-y-1.5" style={{ paddingLeft: level === 0 ? '0' : '24px' }}>`
);

content = content.replace(
  /<div className="flex items-start gap-3">[\s\S]*?<\/article>/,
  `
        <div className="flex items-start gap-3 relative group">
          {isGroup && (
            <button 
              type="button"
              onClick={(e) => { e.stopPropagation(); setIsExpanded(!isExpanded); }}
              className="absolute -left-3 top-2.5 bg-white border border-slate-200 rounded-full p-0.5 text-slate-400 hover:text-slate-600 hover:border-slate-300 z-10 shadow-sm transition-transform"
            >
              <ChevronRight className={\`h-3 w-3 transition-transform \${isExpanded ? 'rotate-90' : ''}\`} />
            </button>
          )}

          <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">
            <Icon className="h-4 w-4" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onSelect(node.menu_id)}
                className="cursor-pointer text-left text-sm font-semibold text-slate-900"
              >
                {title}
              </button>
              <Badge variant="outline" className="border-slate-200 bg-slate-50 text-slate-500 py-0 h-5 text-[10px]">
                {sourceLabel}
              </Badge>
              <Badge variant="outline" className="border-slate-200 bg-slate-50 text-slate-500 py-0 h-5 text-[10px]">
                {isGroup ? '分组' : '页面'}
              </Badge>
              {!node.is_visible && (
                <Badge variant="outline" className="border-amber-200 bg-amber-50 text-amber-700 py-0 h-5 text-[10px]">
                  已隐藏
                </Badge>
              )}
            </div>
            <p className="mt-1.5 text-xs leading-5 text-slate-500">{subtitle}</p>
          </div>

          <div className="flex items-center gap-0.5 opacity-60 group-hover:opacity-100 transition-opacity">
            <div className="flex h-8 w-8 items-center justify-center rounded-full text-slate-400 cursor-grab active:cursor-grabbing hover:bg-slate-100">
              <GripVertical className="h-4 w-4" />
            </div>
            <Button
              size="icon"
              variant="ghost"
              className="h-8 w-8 text-slate-500 hover:bg-slate-100"
              onClick={(event) => {
                event.stopPropagation();
                onToggleVisible(node.menu_id, !node.is_visible);
              }}
            >
              {node.is_visible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="h-8 w-8 text-rose-500 hover:bg-rose-50 hover:text-rose-600"
              onClick={(event) => {
                event.stopPropagation();
                onRemoveMenu(node.menu_id);
              }}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </article>`
);

content = content.replace(
  /\{node\.children\.length > 0 && \([\s\S]*?\}\)\}[\s\S]*?<\/div>[\s\S]*?\)\}/,
  `{isGroup && isExpanded && (
        <div className="border-l-2 border-slate-100 ml-[20px] pl-3 mt-1.5 relative">
          {node.children.length > 0 ? (
            <div className="space-y-1.5">
              {node.children.map((child) => (
                <TreeNodeRow
                  key={child.menu_id}
                  node={child as DesignerNode}
                  level={level + 1}
                  selectedMenuId={selectedMenuId}
                  systemMenuMap={systemMenuMap}
                  dragPayload={dragPayload}
                  activeDropTarget={activeDropTarget}
                  onSelect={onSelect}
                  onDropToTree={onDropToTree}
                  onRemoveMenu={onRemoveMenu}
                  onToggleVisible={onToggleVisible}
                  onTreeDragStart={onTreeDragStart}
                  onDragEnd={onDragEnd}
                  onDropTargetChange={onDropTargetChange}
                  canDropAt={canDropAt}
                />
              ))}
            </div>
          ) : (
            <div className="py-4 text-center border border-dashed border-slate-200 rounded-xl bg-slate-50/50 mt-2 mb-1">
              <p className="text-xs text-slate-400">该分组暂无子菜单</p>
            </div>
          )}
          
          <div className="mt-2">
            <DropZone
              label={\`拖到这里，放入「\${title}」内部\`}
              destination={{ targetId: node.menu_id, position: 'inside' }}
              dragPayload={dragPayload}
              activeDropTarget={activeDropTarget}
              compact
              onDropToTree={onDropToTree}
              onDropTargetChange={onDropTargetChange}
              canDropAt={canDropAt}
            />
          </div>
        </div>
      )}`
);

content = content.replace(
  /\{isGroup && \(\n\s*<div className="mt-4">\n\s*<DropZone[\s\S]*?<\/div>\n\s*\)\}/,
  `` // remove the old inside dropzone, we moved it
);

fs.writeFileSync('src/app/components/MenuConfig/MenuTreeEditor.tsx', content);
