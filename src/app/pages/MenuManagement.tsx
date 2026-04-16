import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from 'react';
import { GripVertical, RotateCcw, Save } from 'lucide-react';
import { useNavigate } from 'react-router';

import { Button } from '../components/ui/button';
import { usePlatformMenuPreset } from '../hooks/useMenuConfig';
import { PresetMenuPool } from '../components/MenuConfig/PresetMenuPool';
import { MenuTreeEditor } from '../components/MenuConfig/MenuTreeEditor';
import { MenuPropertiesPanel } from '../components/MenuConfig/MenuPropertiesPanel';
import { getTreeMenuIds } from '../lib/menuPreset';

type DragPayload = {
  type: 'pool' | 'tree';
  menuId: string;
};

const DEFAULT_AVAILABLE_MENU_WIDTH = 252;
const MIN_AVAILABLE_MENU_WIDTH = 220;
const MAX_AVAILABLE_MENU_WIDTH = 420;

function clampWidth(width: number) {
  return Math.min(MAX_AVAILABLE_MENU_WIDTH, Math.max(MIN_AVAILABLE_MENU_WIDTH, width));
}

export default function MenuManagement() {
  const navigate = useNavigate();
  const {
    menuTree,
    selectedMenuId,
    selectedNode,
    selectedSystemMenu,
    systemMenus,
    roleOptions,
    pageOptions,
    isSaving,
    hasPendingChanges,
    saveConfig,
    restoreSavedPreset,
    selectMenu,
    addMenuFromTemplate,
    addCustomGroup,
    moveMenu,
    removeMenu,
    updateMenuItem,
    includeMenuInPool
  } = usePlatformMenuPreset();

  const [dragPayload, setDragPayload] = useState<DragPayload | null>(null);
  const [activeDropTarget, setActiveDropTarget] = useState<string | null>(null);
  const [availableMenuWidth, setAvailableMenuWidth] = useState(DEFAULT_AVAILABLE_MENU_WIDTH);
  const [isResizingAvailableMenu, setIsResizingAvailableMenu] = useState(false);
  const resizeStartXRef = useRef(0);
  const resizeStartWidthRef = useRef(DEFAULT_AVAILABLE_MENU_WIDTH);
  const addedMenuIds = getTreeMenuIds(menuTree);

  const handleDragStart = (menuId: string) => {
    setDragPayload({ type: 'pool', menuId });
  };

  const handleDragEnd = () => {
    setDragPayload(null);
    setActiveDropTarget(null);
  };

  const handleTreeDragStart = (menuId: string) => {
    setDragPayload({ type: 'tree', menuId });
  };

  const handleDropToTree = (destination: any) => {
    if (!dragPayload) {
      return;
    }

    if (dragPayload.type === 'pool') {
      includeMenuInPool(dragPayload.menuId);
      addMenuFromTemplate(dragPayload.menuId, destination);
    } else {
      moveMenu(dragPayload.menuId, destination);
    }

    setDragPayload(null);
    setActiveDropTarget(null);
  };

  const handleDeleteDrop = () => {
    if (dragPayload?.type === 'tree') {
      removeMenu(dragPayload.menuId);
    }

    setDragPayload(null);
    setActiveDropTarget(null);
  };

  const canDropAt = (destination: any) => {
    if (!dragPayload) {
      return false;
    }

    if (dragPayload.type === 'pool') {
      return !addedMenuIds.has(dragPayload.menuId);
    }

    return destination.targetId !== dragPayload.menuId;
  };

  const handleAvailableMenuResizeStart = (event: ReactMouseEvent<HTMLDivElement>) => {
    event.preventDefault();
    resizeStartXRef.current = event.clientX;
    resizeStartWidthRef.current = availableMenuWidth;
    setIsResizingAvailableMenu(true);
  };

  useEffect(() => {
    if (!isResizingAvailableMenu) {
      return;
    }

    const previousCursor = document.body.style.cursor;
    const previousUserSelect = document.body.style.userSelect;

    const handleMouseMove = (event: MouseEvent) => {
      const delta = event.clientX - resizeStartXRef.current;
      setAvailableMenuWidth(clampWidth(resizeStartWidthRef.current + delta));
    };

    const handleMouseUp = () => {
      setIsResizingAvailableMenu(false);
    };

    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.body.style.cursor = previousCursor;
      document.body.style.userSelect = previousUserSelect;
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizingAvailableMenu]);

  return (
    <div className="absolute inset-0 flex flex-col bg-gray-50">
      <div className="flex items-center justify-between px-4 py-3 bg-white border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">菜单管理</h1>
          </div>
          {hasPendingChanges && (
            <span className="text-xs text-amber-600 bg-amber-50 px-2 py-1 rounded">
              有未保存的更改
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={restoreSavedPreset} disabled={!hasPendingChanges}>
            <RotateCcw className="h-4 w-4 mr-2" />
            重置未保存变更
          </Button>
          <Button variant="outline" onClick={() => navigate(-1)}>
            取消
          </Button>
          <Button onClick={saveConfig} disabled={isSaving || !hasPendingChanges}>
            <Save className="h-4 w-4 mr-2" />
            {isSaving ? '保存中...' : '保存'}
          </Button>
        </div>
      </div>

      <div className="flex-1 flex min-h-0 overflow-hidden">
        <div
          data-testid="available-menu-panel"
          className="flex-shrink-0 bg-white flex flex-col min-h-0 border-r border-gray-200"
          style={{ width: `${availableMenuWidth}px` }}
        >
          <PresetMenuPool
            systemMenus={systemMenus}
            menuTree={menuTree}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
          />
        </div>

        <div
          data-testid="available-menu-resize-handle"
          role="separator"
          aria-label="调整可用菜单宽度"
          aria-orientation="vertical"
          aria-valuemin={MIN_AVAILABLE_MENU_WIDTH}
          aria-valuemax={MAX_AVAILABLE_MENU_WIDTH}
          aria-valuenow={availableMenuWidth}
          onMouseDown={handleAvailableMenuResizeStart}
          className={[
            'group relative flex w-3 flex-shrink-0 cursor-col-resize items-center justify-center bg-white transition-colors',
            isResizingAvailableMenu ? 'bg-sky-50' : 'hover:bg-slate-50'
          ].join(' ')}
        >
          <div className="h-full w-px bg-gray-200" />
          <div className="pointer-events-none absolute flex h-9 w-4 items-center justify-center rounded-full border border-slate-200 bg-white shadow-sm transition-colors group-hover:border-sky-200 group-hover:bg-sky-50">
            <GripVertical className="h-3.5 w-3.5 text-slate-400 group-hover:text-sky-600" />
          </div>
        </div>

        <div className="flex-1 min-w-0 border-r border-gray-200 bg-white flex flex-col min-h-0">
          <MenuTreeEditor
            menuTree={menuTree}
            selectedMenuId={selectedMenuId}
            systemMenus={systemMenus}
            dragPayload={dragPayload}
            activeDropTarget={activeDropTarget}
            onSelect={selectMenu}
            onAddGroup={addCustomGroup}
            onDropToTree={handleDropToTree}
            onDeleteDrop={handleDeleteDrop}
            onRemoveMenu={removeMenu}
            onToggleVisible={(menuId, nextVisible) => updateMenuItem(menuId, { is_visible: nextVisible })}
            onTreeDragStart={handleTreeDragStart}
            onDragEnd={handleDragEnd}
            onDropTargetChange={setActiveDropTarget}
            canDropAt={canDropAt}
            title="企业预设菜单"
            description=""
            addGroupLabel="新建菜单"
            emptyStateCopy="先将菜单池中的菜单拖入此处，或新建菜单整理企业预设菜单。"
          />
        </div>

        <div className="flex-1 min-w-0 bg-white flex flex-col min-h-0">
          <MenuPropertiesPanel
            systemMenus={systemMenus}
            menuTree={menuTree}
            selectedNode={selectedNode}
            selectedSystemMenu={selectedSystemMenu}
            roleOptions={roleOptions}
            pageOptions={pageOptions}
            onUpdate={updateMenuItem}
            onMove={moveMenu}
          />
        </div>
      </div>
    </div>
  );
}
