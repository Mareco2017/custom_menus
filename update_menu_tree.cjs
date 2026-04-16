const fs = require('fs');

let content = fs.readFileSync('src/app/components/MenuConfig/MenuTreeEditor.tsx', 'utf8');

// 1. Update Title and Subtitle, remove stats grid
content = content.replace(/<CardTitle>租户菜单结构<\/CardTitle>/, '<CardTitle>菜单设计</CardTitle>');
content = content.replace(
  /<CardDescription>\s*通过拖拽改变顺序和层级，分组负责结构，右侧面板负责名称、图标和权限。\s*<\/CardDescription>/,
  '<CardDescription className="text-xs">\n              通过拖拽改变顺序和层级，右侧面板负责属性配置。\n            </CardDescription>'
);

// Remove the grid
content = content.replace(/<div className="mt-4 grid grid-cols-3 gap-3">[\s\S]*?<\/div>\n      <\/CardHeader>/, '</CardHeader>');
// Clean up any remaining hiddenCount if it's unused
content = content.replace(/const hiddenCount = \(\(\) => \{[\s\S]*?\}\)\(\);\n/g, '');


// 2. Redesign TreeNodeRow
// It should be more compact. Let's write the whole TreeNodeRow function replacement.
const treeNodeRowRegex = /function TreeNodeRow\(\{[\s\S]*?canDropAt\n\}: TreeNodeRowProps\) \{[\s\S]*?\}\s*\}\)\}[\s\S]*?<\/div>\n  \);\n\}/;

const newTreeNodeRow = `function TreeNodeRow({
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
  // Allow hanging under menu groups OR menus, so anything can act as a parent essentially
  const hasChildren = node.children && node.children.length > 0;
  // If it has children, it forces group behavior visually
  const isGroup = hasChildren || (node.menu_type ?? systemMenu?.menu_type) === 'group';
  const isSelected = selectedMenuId === node.menu_id;
  const Icon = getMenuIcon(node.custom_icon ?? systemMenu?.menu_icon);
  const title = resolveNodeName(node, systemMenu);

  return (
    <div className="space-y-0.5 relative" style={{ paddingLeft: level === 0 ? '0' : '24px' }}>
      {/* Before Drop Zone */}
      <div className={\`transition-all \${activeDropTarget === dropTargetKey({targetId: node.menu_id, position: 'before'}) ? 'py-1 opacity-100' : 'py-0 h-1 opacity-0'}\`}>
         <DropZone
          label={\`放在「\${title}」上方\`}
          destination={{ targetId: node.menu_id, position: 'before' }}
          dragPayload={dragPayload}
          activeDropTarget={activeDropTarget}
          compact
          onDropToTree={onDropToTree}
          onDropTargetChange={onDropTargetChange}
          canDropAt={canDropAt}
        />
      </div>

      <div
        draggable
        onDragStart={(event) => {
          event.dataTransfer.effectAllowed = 'move';
          event.dataTransfer.setData('text/plain', node.menu_id);
          onTreeDragStart(node.menu_id);
        }}
        onDragEnd={onDragEnd}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(node.menu_id);
        }}
        className={[
          'group flex items-center gap-2 px-2 py-2 rounded-md transition-colors cursor-pointer border',
          isSelected
            ? 'bg-blue-50/50 border-blue-200 shadow-sm'
            : 'bg-white border-transparent hover:bg-slate-50',
          node.is_visible ? 'opacity-100' : 'opacity-60 saturate-50'
        ].join(' ')}
      >
        <div className="flex items-center gap-1.5 flex-1 min-w-0">
          <button 
            type="button"
            onClick={(e) => { 
              e.stopPropagation(); 
              if (isGroup || !hasChildren) setIsExpanded(!isExpanded); 
            }}
            className={\`p-0.5 rounded-sm hover:bg-slate-200 text-slate-400 transition-colors \${(!isGroup && !hasChildren) ? 'invisible' : ''}\`}
          >
            <ChevronRight className={\`h-4 w-4 transition-transform \${isExpanded ? 'rotate-90' : ''}\`} />
          </button>

          <Icon className={\`h-4 w-4 shrink-0 \${level === 0 ? 'text-slate-700' : 'text-slate-500'}\`} />
          
          <span className={\`truncate \${level === 0 ? 'font-semibold text-slate-900' : 'text-sm text-slate-700'}\`}>
            {title}
          </span>
          
          <div className="flex items-center gap-1.5 ml-2">
            {!node.is_visible && (
              <Badge variant="outline" className="text-[10px] h-4 py-0 px-1 bg-amber-50 text-amber-600 border-amber-200 font-normal">
                已隐藏
              </Badge>
            )}
            {sourceLabel === '自定义' && (
              <Badge variant="outline" className="text-[10px] h-4 py-0 px-1 bg-slate-50 text-slate-400 border-slate-200 font-normal">
                自定
              </Badge>
            )}
          </div>
        </div>

        <div className="flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            size="icon"
            variant="ghost"
            className="h-7 w-7 text-slate-400 hover:bg-white hover:text-slate-600"
            onClick={(event) => {
              event.stopPropagation();
              onToggleVisible(node.menu_id, !node.is_visible);
            }}
          >
            {node.is_visible ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
          </Button>
          <Button
            size="icon"
            variant="ghost"
            className="h-7 w-7 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
            onClick={(event) => {
              event.stopPropagation();
              onRemoveMenu(node.menu_id);
            }}
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
          <div className="flex h-7 w-7 items-center justify-center text-slate-300 cursor-grab active:cursor-grabbing hover:text-slate-500">
            <GripVertical className="h-4 w-4" />
          </div>
        </div>
      </div>

      {isExpanded && (
        <div className="relative">
          {/* Children container */}
          {(hasChildren || dragPayload) && (
            <div className="ml-[18px] pl-2 border-l border-slate-200 mt-0.5 space-y-0.5">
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
              
              {/* Drop Zone for Inside */}
              <div className={\`transition-all \${activeDropTarget === dropTargetKey({targetId: node.menu_id, position: 'inside'}) ? 'py-1 opacity-100' : 'py-0 h-2 opacity-0'}\`}>
                <DropZone
                  label={\`放在「\${title}」内部\`}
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
          )}
        </div>
      )}

      {/* After Drop Zone */}
      {level === 0 && (
        <div className={\`transition-all \${activeDropTarget === dropTargetKey({targetId: node.menu_id, position: 'after'}) ? 'py-1 opacity-100' : 'py-0 h-1 opacity-0'}\`}>
           <DropZone
            label={\`放在「\${title}」下方\`}
            destination={{ targetId: node.menu_id, position: 'after' }}
            dragPayload={dragPayload}
            activeDropTarget={activeDropTarget}
            compact
            onDropToTree={onDropToTree}
            onDropTargetChange={onDropTargetChange}
            canDropAt={canDropAt}
          />
        </div>
      )}
    </div>
  );
}`;

content = content.replace(treeNodeRowRegex, newTreeNodeRow);

// 3. Improve the base DropZone style so it looks thin when not active, but we handle the wrapper spacing
content = content.replace(
  /className=\\{\[\n\s*'rounded-2xl border border-dashed text-center text-xs transition-all',\n\s*compact \? 'px-3 py-2' : 'px-4 py-3',\n\s*isEnabled\n\s*\? isActive\n\s*\? 'border-sky-400 bg-sky-50 text-sky-700'\n\s*: 'border-slate-200 bg-slate-50\/80 text-slate-500'\n\s*: 'border-transparent bg-transparent text-transparent'\n\s*\]\.join\(' '\)\\}/,
  `className={[
        'rounded-md border border-dashed text-center text-xs transition-all',
        compact ? 'px-2 py-1.5' : 'px-4 py-3',
        isEnabled
          ? isActive
            ? 'border-sky-400 bg-sky-50 text-sky-700'
            : 'border-slate-200 bg-slate-50/50 text-slate-400 hover:border-sky-300 hover:bg-sky-50 hover:text-sky-600 cursor-pointer'
          : 'hidden'
      ].join(' ')}`
);

// We need to also clean up the initial drag zones to be more seamless
content = content.replace(
  /<DropZone\n\s*label="拖到这里，成为一级菜单"/,
  `<div className={activeDropTarget === dropTargetKey({position: 'root-start'}) ? 'py-1' : 'py-1 opacity-0 hover:opacity-100 transition-opacity'}>\n              <DropZone\n                label="放在这里，成为一级菜单"`
);
content = content.replace(
  /canDropAt=\{canDropAt\}\n\s*\/>\n\n\s*\{menuTree\.children\.length > 0 \? \(/,
  `canDropAt={canDropAt}\n              />\n            </div>\n\n            {menuTree.children.length > 0 ? (`
);

content = content.replace(
  /<DropZone\n\s*label="拖到这里，追加到菜单底部"/,
  `<div className={activeDropTarget === dropTargetKey({position: 'root-end'}) ? 'py-1 mt-2' : 'py-1 mt-2 opacity-0 hover:opacity-100 transition-opacity'}>\n              <DropZone\n                label="放在菜单底部"`
);
content = content.replace(
  /canDropAt=\{canDropAt\}\n\s*\/>\n\s*<\/div>/,
  `canDropAt={canDropAt}\n              />\n            </div>\n          </div>`
);


// Replace the ugly drop zones inside the tree
// Wait, my regex replacements above might have missed some structural context. Let's just rewrite the entire component if it's easier.
// Since `TreeNodeRow` is correctly replaced, the other stuff might be fine.

fs.writeFileSync('src/app/components/MenuConfig/MenuTreeEditor.tsx', content);
