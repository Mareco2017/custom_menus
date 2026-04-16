const fs = require('fs');

const content = `import { Eye, EyeOff, FolderPlus, GripVertical, Layers3, Trash2, ChevronRight, ChevronDown } from 'lucide-react';
import { useState } from 'react';

import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { ScrollArea } from '../ui/scroll-area';
import {
  type DesignerNode,
  type DesignerSystemMenu,
  type DesignerTree,
  type InsertDestination,
  resolveNodeName
} from '../../lib/menuDesigner';
import { getMenuIcon } from './menuIconMap';

type DragPayload = {
  type: 'pool' | 'tree';
  menuId: string;
};

interface MenuTreeEditorProps {
  menuTree: DesignerTree;
  selectedMenuId: string | null;
  systemMenus: DesignerSystemMenu[];
  dragPayload: DragPayload | null;
  activeDropTarget: string | null;
  onSelect: (menuId: string) => void;
  onAddGroup: () => void;
  onDropToTree: (destination: InsertDestination) => void;
  onDeleteDrop: () => void;
  onRemoveMenu: (menuId: string) => void;
  onToggleVisible: (menuId: string, nextVisible: boolean) => void;
  onTreeDragStart: (menuId: string) => void;
  onDragEnd: () => void;
  onDropTargetChange: (targetKey: string | null) => void;
  canDropAt: (destination: InsertDestination) => boolean;
}

function dropTargetKey(destination: InsertDestination) {
  return \`\${destination.position}:\${destination.targetId ?? 'root'}\`;
}

interface DropZoneProps {
  label: string;
  destination: InsertDestination;
  dragPayload: DragPayload | null;
  activeDropTarget: string | null;
  compact?: boolean;
  onDropToTree: (destination: InsertDestination) => void;
  onDropTargetChange: (targetKey: string | null) => void;
  canDropAt: (destination: InsertDestination) => boolean;
}

function DropZone({
  label,
  destination,
  dragPayload,
  activeDropTarget,
  compact = false,
  onDropToTree,
  onDropTargetChange,
  canDropAt
}: DropZoneProps) {
  const key = dropTargetKey(destination);
  const isEnabled = dragPayload !== null && canDropAt(destination);
  const isActive = activeDropTarget === key;

  if (!isEnabled) {
    return null;
  }

  return (
    <div
      onDragOver={(event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = dragPayload?.type === 'pool' ? 'copy' : 'move';
        onDropTargetChange(key);
      }}
      onDrop={(event) => {
        event.preventDefault();
        onDropToTree(destination);
        onDropTargetChange(null);
      }}
      className={[
        'rounded border border-dashed text-center text-[11px] transition-all cursor-pointer',
        compact ? 'px-2 py-1' : 'px-4 py-2',
        isActive
          ? 'border-sky-400 bg-sky-50 text-sky-700'
          : 'border-slate-200 bg-slate-50/50 text-slate-400 hover:border-sky-300 hover:bg-sky-50 hover:text-sky-600'
      ].join(' ')}
    >
      {label}
    </div>
  );
}

interface TreeNodeRowProps {
  node: DesignerNode;
  level: number;
  selectedMenuId: string | null;
  systemMenuMap: Map<string, DesignerSystemMenu>;
  dragPayload: DragPayload | null;
  activeDropTarget: string | null;
  onSelect: (menuId: string) => void;
  onDropToTree: (destination: InsertDestination) => void;
  onRemoveMenu: (menuId: string) => void;
  onToggleVisible: (menuId: string, nextVisible: boolean) => void;
  onTreeDragStart: (menuId: string) => void;
  onDragEnd: () => void;
  onDropTargetChange: (targetKey: string | null) => void;
  canDropAt: (destination: InsertDestination) => boolean;
}

function TreeNodeRow({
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
  
  // Any node can have children if dropped inside, but explicitly mark groups
  const hasChildren = node.children && node.children.length > 0;
  const isGroup = hasChildren || (node.menu_type ?? systemMenu?.menu_type) === 'group';
  const isSelected = selectedMenuId === node.menu_id;
  
  const Icon = getMenuIcon(node.custom_icon ?? systemMenu?.menu_icon);
  const title = resolveNodeName(node, systemMenu);

  const indentMap: Record<number, string> = {
    0: '0px',
    1: '24px',
    2: '48px',
    3: '72px'
  };

  return (
    <div className="relative">
      <div className={\`transition-all \${activeDropTarget === dropTargetKey({targetId: node.menu_id, position: 'before'}) ? 'py-1 opacity-100' : 'py-0 h-1 opacity-0'}\`} style={{ paddingLeft: indentMap[level] ?? '0px' }}>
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
          'group flex items-center gap-2 px-2 py-1.5 rounded-md transition-colors cursor-pointer border',
          isSelected
            ? 'bg-sky-50/60 border-sky-100 shadow-sm'
            : 'bg-white border-transparent hover:bg-slate-50',
          node.is_visible ? 'opacity-100' : 'opacity-60 saturate-50',
          level === 0 ? 'mt-1' : ''
        ].join(' ')}
        style={{ marginLeft: indentMap[level] ?? '0px' }}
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
            <div className="mt-0.5">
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
              
              <div className={\`transition-all \${activeDropTarget === dropTargetKey({targetId: node.menu_id, position: 'inside'}) ? 'py-1 opacity-100' : 'py-0 h-1 opacity-0'}\`} style={{ paddingLeft: indentMap[level + 1] ?? '0px' }}>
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
}

export function MenuTreeEditor({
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
  const systemMenuMap = new Map(systemMenus.map((menu) => [menu.menu_id, menu]));

  return (
    <Card className="h-full border-slate-200/80 bg-white/90 shadow-[0_18px_50px_rgba(15,23,42,0.06)]">
      <CardHeader className="border-b border-slate-200/80 pb-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <CardTitle className="text-lg">菜单设计</CardTitle>
            <CardDescription className="text-xs mt-1 text-slate-500">
              通过拖拽左侧功能到树中改变顺序和层级，右侧面板配置属性。
            </CardDescription>
          </div>
          <Button onClick={onAddGroup} className="bg-slate-900 text-white hover:bg-slate-800 h-8 text-xs px-3">
            <FolderPlus className="h-3.5 w-3.5 mr-1" />
            新建分组
          </Button>
        </div>
      </CardHeader>

      <CardContent className="flex h-full min-h-0 flex-col p-0 h-[calc(100%-72px)]">
        <ScrollArea className="min-h-0 flex-1 px-4 py-2">
          <div className="space-y-0.5 pb-10">
            <div className={\`transition-all \${activeDropTarget === dropTargetKey({position: 'root-start'}) ? 'py-1' : 'py-1 opacity-0 hover:opacity-100'}\`}>
              <DropZone
                label="放在这里，成为第一个一级菜单"
                destination={{ position: 'root-start' }}
                dragPayload={dragPayload}
                activeDropTarget={activeDropTarget}
                onDropToTree={onDropToTree}
                onDropTargetChange={onDropTargetChange}
                canDropAt={canDropAt}
              />
            </div>

            {menuTree.children.length > 0 ? (
              menuTree.children.map((node) => (
                <TreeNodeRow
                  key={node.menu_id}
                  node={node as DesignerNode}
                  level={0}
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
              ))
            ) : (
              <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/60 px-6 py-12 text-center my-4">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white text-slate-400 shadow-sm">
                  <Layers3 className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-sm font-semibold text-slate-800">建立导航骨架</h3>
                <p className="mt-1.5 text-xs text-slate-500">
                  新建分组，或直接从左侧功能拖入此处。
                </p>
              </div>
            )}

            <div className={\`transition-all \${activeDropTarget === dropTargetKey({position: 'root-end'}) ? 'py-1 mt-2' : 'py-1 mt-2 opacity-0 hover:opacity-100'}\`}>
              <DropZone
                label="追加到一级菜单底部"
                destination={{ position: 'root-end' }}
                dragPayload={dragPayload}
                activeDropTarget={activeDropTarget}
                onDropToTree={onDropToTree}
                onDropTargetChange={onDropTargetChange}
                canDropAt={canDropAt}
              />
            </div>
          </div>
        </ScrollArea>

        {dragPayload?.type === 'tree' && (
          <div className="p-4 border-t border-slate-100 bg-slate-50/50">
            <div
              onDragOver={(event) => {
                event.preventDefault();
                onDropTargetChange('trash');
              }}
              onDrop={(event) => {
                event.preventDefault();
                onDeleteDrop();
                onDropTargetChange(null);
              }}
              className={[
                'flex items-center justify-center gap-2 rounded-lg border border-dashed px-4 py-2.5 text-xs transition-all cursor-pointer',
                activeDropTarget === 'trash'
                  ? 'border-rose-400 bg-rose-50 text-rose-700'
                  : 'border-rose-200 bg-white text-rose-500 hover:bg-rose-50'
              ].join(' ')}
            >
              <Trash2 className="h-4 w-4" />
              拖到这里删除菜单
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
`
fs.writeFileSync('src/app/components/MenuConfig/MenuTreeEditor.tsx', content);
