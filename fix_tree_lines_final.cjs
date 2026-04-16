const fs = require('fs');

let content = fs.readFileSync('src/app/components/MenuConfig/MenuTreeEditor.tsx', 'utf8');

const regex = /function TreeNodeRow\(\{[\s\S]*?\}\s*\}\)\}[\s\S]*?<\/div>\n  \);\n\}/;

const newContent = `function TreeNodeRow({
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
  
  const hasChildren = node.children && node.children.length > 0;
  const isGroup = hasChildren || (node.menu_type ?? systemMenu?.menu_type) === 'group';
  const isSelected = selectedMenuId === node.menu_id;
  
  const Icon = getMenuIcon(node.custom_icon ?? systemMenu?.menu_icon);
  const title = resolveNodeName(node, systemMenu);

  return (
    <div className="relative">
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
          'group flex items-center gap-2 px-2 py-1.5 rounded-md transition-colors cursor-pointer border relative',
          isSelected
            ? 'bg-sky-50/60 border-sky-100 shadow-sm'
            : 'bg-white border-transparent hover:bg-slate-50',
          node.is_visible ? 'opacity-100' : 'opacity-60 saturate-50',
          level === 0 ? 'mt-1' : ''
        ].join(' ')}
      >
        <div className="flex items-center gap-1.5 flex-1 min-w-0">
          <button 
            type="button"
            onClick={(e) => { 
              e.stopPropagation(); 
              if (isGroup) setIsExpanded(!isExpanded); 
            }}
            className={\`p-0.5 rounded-sm hover:bg-slate-200 text-slate-400 transition-colors \${!isGroup ? 'invisible' : ''}\`}
          >
            <ChevronRight className={\`h-3.5 w-3.5 transition-transform \${isExpanded ? 'rotate-90' : ''}\`} />
          </button>

          <Icon className={\`h-4 w-4 shrink-0 \${level === 0 ? 'text-slate-700' : 'text-slate-500'}\`} />
          
          <span className={\`truncate \${level === 0 ? 'font-medium text-slate-900 text-sm' : 'text-sm text-slate-700'}\`}>
            {title}
          </span>
          
          <div className="flex items-center gap-1.5 ml-2">
            {!node.is_visible && (
              <Badge variant="outline" className="text-[10px] h-[18px] py-0 px-1.5 bg-amber-50 text-amber-600 border-amber-200 font-normal">
                已隐藏
              </Badge>
            )}
            {sourceLabel === '自定义' && (
              <Badge variant="outline" className="text-[10px] h-[18px] py-0 px-1.5 bg-slate-50 text-slate-400 border-slate-200 font-normal">
                自定
              </Badge>
            )}
            {isGroup && !hasChildren && (
               <span className="text-[10px] text-slate-400 ml-1">空</span>
            )}
          </div>
        </div>

        <div className="flex items-center opacity-0 group-hover:opacity-100 transition-opacity gap-0.5">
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

      {isGroup && isExpanded && (
        <div className="relative">
          {(hasChildren || dragPayload) && (
            <div className="ml-5 mt-1 border-l border-slate-200/80 pl-3">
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
              
              <div className={\`transition-all \${activeDropTarget === dropTargetKey({targetId: node.menu_id, position: 'inside'}) ? 'py-1 opacity-100' : 'py-0 h-1 opacity-0'}\`}>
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
    </div>
  );
}`;

if (content.match(regex)) {
  content = content.replace(regex, newContent);
  // remove the indentMap entirely because it's no longer used
  content = content.replace(/const indentMap: Record<number, string> = \{[\s\S]*?\};\n/g, '');
  fs.writeFileSync('src/app/components/MenuConfig/MenuTreeEditor.tsx', content);
  console.log("Success");
} else {
  console.log("Regex didn't match");
}

