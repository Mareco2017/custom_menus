import { FolderPlus, GripVertical, Layers3, Trash2, ChevronRight, ChevronDown } from 'lucide-react';
import { useState, useEffect } from 'react';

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
  isReadOnly?: boolean;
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
  title?: string;
  description?: string;
  addGroupLabel?: string;
  emptyStateCopy?: string;
  emptyStateActionLabel?: string;
  onEmptyStateAction?: () => void;
}

function dropTargetKey(destination: InsertDestination) {
  return `${destination.position}:${destination.targetId ?? 'root'}`;
}

interface DropZoneProps {
  isReadOnly?: boolean;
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
  isReadOnly = false,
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

  if (!isEnabled || isReadOnly) {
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
        compact ? 'px-2 py-0.5' : 'px-4 py-1.5',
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
  isReadOnly?: boolean;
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
  isReadOnly = false,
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
  canDropAt,
  expandAllCounter,
  collapseAllCounter
}: TreeNodeRowProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    if (expandAllCounter > 0) setIsExpanded(true);
  }, [expandAllCounter]);

  useEffect(() => {
    if (collapseAllCounter > 0) setIsExpanded(false);
  }, [collapseAllCounter]);
  const systemMenu = systemMenuMap.get(node.menu_id);
  const hasChildren = node.children && node.children.length > 0;
  const isGroup = hasChildren || (node.menu_type ?? systemMenu?.menu_type) === 'group';
  const isSelected = selectedMenuId === node.menu_id;
  
  const Icon = getMenuIcon(node.custom_icon ?? systemMenu?.menu_icon);
  const title = resolveNodeName(node, systemMenu);

  return (
    <div className="relative">
      {dragPayload && (
      <div className={`transition-all ${activeDropTarget === dropTargetKey({targetId: node.menu_id, position: 'before'}) ? 'py-1 opacity-100' : 'py-0 h-1 opacity-0'}`}>
        <DropZone isReadOnly={isReadOnly}
          label={`放在「${title}」上方`}
          destination={{ targetId: node.menu_id, position: 'before' }}
          dragPayload={dragPayload}
          activeDropTarget={activeDropTarget}
          compact
          onDropToTree={onDropToTree}
          onDropTargetChange={onDropTargetChange}
          canDropAt={canDropAt}
        />
      </div>
      )}

      
      <div
        onClick={(e) => {
          e.stopPropagation();
          onSelect(node.menu_id);
        }}
        className={[
          'group flex items-center gap-2 px-2 py-1 min-h-[36px] rounded-md transition-colors cursor-pointer border relative',
          isSelected
            ? 'bg-sky-50/60 border-sky-100 shadow-sm'
            : 'bg-white border-transparent hover:bg-slate-50',
          node.is_visible ? 'opacity-100' : 'opacity-60 saturate-50',
          level === 0 ? 'mt-0.5' : ''
        ].join(' ')}
      >
        <div className="flex items-center gap-1.5 flex-1 min-w-0">
          <button 
            type="button"
            onClick={(e) => { 
              e.stopPropagation(); 
              if (isGroup) setIsExpanded(!isExpanded); 
            }}
            className={`p-0.5 rounded-sm hover:bg-slate-200 text-slate-400 transition-colors ${!isGroup ? 'invisible' : ''}`}
          >
            <ChevronRight className={`h-3.5 w-3.5 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
          </button>

          <Icon className={`h-4 w-4 shrink-0 ${level === 0 ? 'text-slate-700' : 'text-slate-500'}`} />
          
          <span className={`truncate ${level === 0 ? 'font-medium text-slate-900 text-sm' : 'text-sm text-slate-700'}`}>
            {title}
          </span>
          
          <div className="flex items-center gap-1.5 ml-2">
            

            {isGroup && !hasChildren && (
               <span className="text-[10px] text-slate-400 ml-1">空</span>
            )}
          </div>
        </div>

        <div className="flex items-center opacity-0 group-hover:opacity-100 transition-opacity gap-0.5">
          {!isReadOnly && (
            <>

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
              <div 
                draggable={!isReadOnly}
                onDragStart={(event) => {
                  if (isReadOnly) return;
                  event.dataTransfer.effectAllowed = 'move';
                  event.dataTransfer.setData('text/plain', node.menu_id);
                  onTreeDragStart(node.menu_id);
                }}
                onDragEnd={() => {
                  if (isReadOnly) return;
                  onDragEnd();
                }}
                className="flex h-7 w-7 items-center justify-center text-slate-300 cursor-grab active:cursor-grabbing hover:text-slate-500">
                <GripVertical className="h-4 w-4" />
              </div>
            </>
          )}
        </div>
      </div>

      {isGroup && isExpanded && (
        <div className="relative">
          {(hasChildren || dragPayload) && (
            <div className="ml-5 mt-0.5 border-l border-slate-200/80 pl-2">
              {node.children.map((child) => (
                <TreeNodeRow
              isReadOnly={isReadOnly}
                  key={child.menu_id}
                  expandAllCounter={expandAllCounter}
                  collapseAllCounter={collapseAllCounter}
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
              
              {dragPayload && (
              <div className={`transition-all ${activeDropTarget === dropTargetKey({targetId: node.menu_id, position: 'inside'}) ? 'py-1 opacity-100' : 'py-0 h-1 opacity-0'}`}>
                <DropZone isReadOnly={isReadOnly}
                  label={`放在「${title}」内部`}
                  destination={{ targetId: node.menu_id, position: 'inside' }}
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
          )}
        </div>
      )}

      {dragPayload && (
      <div className={`transition-all ${activeDropTarget === dropTargetKey({targetId: node.menu_id, position: 'after'}) ? 'py-1 opacity-100' : 'py-0 h-1 opacity-0'}`}>
           <DropZone isReadOnly={isReadOnly}
            label={`放在「${title}」下方`}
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
  isReadOnly = false,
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
  canDropAt,
  title,
  description,
  addGroupLabel = '新建菜单',
  emptyStateCopy = '新建菜单，或直接从左侧功能拖入此处。',
  emptyStateActionLabel,
  onEmptyStateAction
}: MenuTreeEditorProps) {
  const [expandAllCounter, setExpandAllCounter] = useState(0);
  const [collapseAllCounter, setCollapseAllCounter] = useState(0);
  const systemMenuMap = new Map(systemMenus.map((menu) => [menu.menu_id, menu]));
  const resolvedTitle = title ?? (isReadOnly ? '当前菜单' : '菜单设计');
  const resolvedDescription =
    description ?? (isReadOnly ? '当前菜单' : '通过拖拽左侧功能到树中改变顺序和层级，右侧面板配置属性。');

  return (
    <Card className="flex-1 flex flex-col min-h-0 border-slate-200/80 bg-white/90 shadow-[0_18px_50px_rgba(15,23,42,0.06)] overflow-hidden rounded-none border-none">
      <CardHeader className="border-b border-slate-200/80 pb-3 px-4 pt-4 z-10 bg-white">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <CardTitle className="text-base font-semibold text-slate-900 leading-none">
              {resolvedTitle}
            </CardTitle>
            {resolvedDescription ? (
              <CardDescription className="text-xs text-slate-500 mt-1">
                {resolvedDescription}
              </CardDescription>
            ) : null}
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={() => setExpandAllCounter(c => c + 1)} className="h-8 text-xs px-3 text-slate-600 bg-white hover:bg-slate-50 border-slate-200">
              全部展开
            </Button>
            <Button variant="outline" onClick={() => setCollapseAllCounter(c => c + 1)} className="h-8 text-xs px-3 text-slate-600 bg-white hover:bg-slate-50 border-slate-200">
              全部收起
            </Button>
            {!isReadOnly && (
              <Button onClick={() => onAddGroup()} className="bg-slate-900 text-white hover:bg-slate-800 h-8 text-xs px-3 ml-1">
                <FolderPlus className="h-3.5 w-3.5 mr-1" />
                {addGroupLabel}
              </Button>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex-1 min-h-0 flex flex-col p-0">
        <ScrollArea className="min-h-0 flex-1 px-4 py-0">
          <div className="space-y-0 pb-6">
            {dragPayload && (
              <div className={`transition-all ${activeDropTarget === dropTargetKey({position: 'root-start'}) ? 'py-1' : 'py-1 opacity-0 hover:opacity-100'}`}>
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
            )}

            {menuTree.children.length > 0 ? (
              menuTree.children.map((node) => (
                <TreeNodeRow
                  isReadOnly={isReadOnly}
                  key={node.menu_id}
                  expandAllCounter={expandAllCounter}
                  collapseAllCounter={collapseAllCounter}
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
              <div 
                className={`rounded-xl border border-dashed px-6 py-8 text-center my-2 transition-all ${activeDropTarget === dropTargetKey({position: 'root-end'}) ? 'border-sky-400 bg-sky-50' : 'border-slate-200 bg-slate-50/60'}`}
                onDragOver={(e) => {
                  if (dragPayload && canDropAt({position: 'root-end'})) {
                    e.preventDefault();
                    e.dataTransfer.dropEffect = dragPayload.type === 'pool' ? 'copy' : 'move';
                    onDropTargetChange(dropTargetKey({position: 'root-end'}));
                  }
                }}
                onDrop={(e) => {
                  if (dragPayload && canDropAt({position: 'root-end'})) {
                    e.preventDefault();
                    onDropToTree({position: 'root-end'});
                    onDropTargetChange(null);
                  }
                }}
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white text-slate-400 shadow-sm">
                  <Layers3 className="h-5 w-5" />
                </div>
                <p className="mt-4 text-xs text-slate-500">
                  {emptyStateCopy}
                </p>
                {!isReadOnly && emptyStateActionLabel && onEmptyStateAction ? (
                  <Button
                    variant="outline"
                    onClick={onEmptyStateAction}
                    className="mt-4 h-8 text-xs px-3 text-slate-700 bg-white hover:bg-slate-50 border-slate-200"
                  >
                    {emptyStateActionLabel}
                  </Button>
                ) : null}
              </div>
            )}

            {dragPayload && (
            <div className={`transition-all ${activeDropTarget === dropTargetKey({position: 'root-end'}) ? 'py-1 mt-2' : 'py-1 mt-2 opacity-0 hover:opacity-100'}`}>
              <DropZone isReadOnly={isReadOnly}
                label="追加到一级菜单底部"
                destination={{ position: 'root-end' }}
                dragPayload={dragPayload}
                activeDropTarget={activeDropTarget}
                onDropToTree={onDropToTree}
                onDropTargetChange={onDropTargetChange}
                canDropAt={canDropAt}
              />
            </div>
            )}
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
