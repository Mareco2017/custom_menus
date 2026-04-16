import { useState } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router';
import { Save, RotateCcw, ArrowLeft } from 'lucide-react';

import { Button } from '../components/ui/button';
import { useMenuConfig } from '../hooks/useMenuConfig';
import { MenuTreeEditor } from '../components/MenuConfig/MenuTreeEditor';
import { MenuPropertiesPanel } from '../components/MenuConfig/MenuPropertiesPanel';

type DragPayload = {
  type: 'tree';
  menuId: string;
};

export function MenuConfig() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const mode = searchParams.get('mode') || 'view';
  const navigate = useNavigate();

  const isEditMode = mode === 'edit';

  const {
    scheme,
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
    restorePreset,
    selectMenu,
    addCustomGroup,
    moveMenu,
    removeMenu,
    updateMenuItem
  } = useMenuConfig(id);

  const [dragPayload, setDragPayload] = useState<DragPayload | null>(null);
  const [activeDropTarget, setActiveDropTarget] = useState<string | null>(null);

  if (!scheme) {
    return <div className="p-8 text-center text-gray-500">找不到该方案或已被删除</div>;
  }

  const handleDragEnd = () => {
    setDragPayload(null);
    setActiveDropTarget(null);
  };

  const handleTreeDragStart = (menuId: string) => {
    setDragPayload({ type: 'tree', menuId });
  };

  const handleDropToTree = (destination: any) => {
    if (!dragPayload) return;

    if (dragPayload.type === 'tree') {
      moveMenu(dragPayload.menuId, destination);
    }

    setDragPayload(null);
    setActiveDropTarget(null);
  };

  const handleDeleteDrop = () => {
    if (dragPayload) {
      removeMenu(dragPayload.menuId);
    }
    setDragPayload(null);
    setActiveDropTarget(null);
  };

  const canDropAt = (destination: any): boolean => {
    if (!dragPayload) return false;

    return destination.targetId !== dragPayload.menuId;
  };

  const handleSave = async () => {
    await saveConfig();
    navigate('/menu-config');
  };

  const toggleMode = (newMode: 'edit' | 'view') => {
    navigate(`/menu-config/${id}?mode=${newMode}`);
  };

  return (
    <div className="absolute inset-0 flex flex-col bg-gray-50">
      {/* 顶部工具栏 */}
      <div className="flex items-center justify-between px-4 py-3 bg-white border-b border-gray-200 !mt-0">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={() => navigate('/menu-config')} className="-ml-2">
            <ArrowLeft className="w-4 h-4 mr-1" />
            返回列表
          </Button>
          <div className="h-4 w-px bg-gray-300"></div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-semibold text-gray-900">{scheme.scheme_name}</h2>
            {hasPendingChanges && isEditMode && (
              <span className="text-xs text-amber-600 bg-amber-50 px-2 py-1 rounded">
                有未保存的更改
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          {!isEditMode ? (
            <Button onClick={() => toggleMode('edit')}>
              编辑方案
            </Button>
          ) : (
            <>
              <Button variant="outline" onClick={restorePreset} disabled={!hasPendingChanges}>
                <RotateCcw className="h-4 w-4 mr-2" />
                恢复预设
              </Button>
              <Button variant="outline" onClick={() => navigate('/menu-config')}>
                取消
              </Button>
              <Button onClick={handleSave} disabled={isSaving || !hasPendingChanges}>
                <Save className="h-4 w-4 mr-2" />
                {isSaving ? '保存中...' : '保存'}
              </Button>
            </>
          )}
        </div>
      </div>

      {/* 菜单配置视图 */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        {/* 中间：租户菜单树 */}
        <div className="flex-1 min-w-0 border-r border-gray-200 bg-white flex flex-col min-h-0">
          <MenuTreeEditor
            isReadOnly={!isEditMode}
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
            description="基于平台预设菜单裁剪层级、顺序和展示名称，不能新增预设范围外的菜单。"
            addGroupLabel="新建菜单"
            emptyStateCopy="当前方案为空，可新建菜单，或载入预设菜单作为初始结构。"
            emptyStateActionLabel="载入预设菜单"
            onEmptyStateAction={restorePreset}
          />
        </div>

        {/* 右侧：菜单属性面板 */}
        <div className="flex-1 min-w-0 bg-white flex flex-col min-h-0">
          <MenuPropertiesPanel
            isReadOnly={!isEditMode}
            systemMenus={systemMenus} menuTree={menuTree} selectedNode={selectedNode} onMove={moveMenu}
            selectedSystemMenu={selectedSystemMenu}
            roleOptions={roleOptions}
            pageOptions={pageOptions}
            onUpdate={updateMenuItem}
          />
        </div>
      </div>
    </div>
  );
}
