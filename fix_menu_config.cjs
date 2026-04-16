const fs = require('fs');
const content = `import { useState, useEffect } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router';
import { Save, RotateCcw, ArrowLeft, Settings2 } from 'lucide-react';

import { Button } from '../components/ui/button';
import { useMenuConfig, useMenuSchemes } from '../hooks/useMenuConfig';
import { MenuPool } from '../components/MenuConfig/MenuPool';
import { MenuTreeEditor } from '../components/MenuConfig/MenuTreeEditor';
import { MenuPropertiesPanel } from '../components/MenuConfig/MenuPropertiesPanel';

type DragPayload = {
  type: 'pool' | 'tree';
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
    restoreDefault,
    selectMenu,
    addMenuFromTemplate,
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
    if (!dragPayload) return;

    if (dragPayload.type === 'pool') {
      addMenuFromTemplate(dragPayload.menuId, destination);
    } else if (dragPayload.type === 'tree') {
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

  const canDropAt = (destination: any): boolean => {
    if (!dragPayload) return false;
    if (dragPayload.type === 'pool') return true;
    if (dragPayload.type === 'tree' && destination.targetId === dragPayload.menuId) return false;
    return true;
  };

  const handleSave = async () => {
    await saveConfig();
    navigate('/menu-config');
  };

  const toggleMode = (newMode: 'edit' | 'view') => {
    navigate(\`/menu-config/\${id}?mode=\${newMode}\`);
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
            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
               优先级: {scheme.priority}
            </span>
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
              <Button variant="outline" onClick={restoreDefault} disabled={!hasPendingChanges}>
                <RotateCcw className="h-4 w-4 mr-2" />
                重置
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
        {/* 左侧：可用功能池 (仅在编辑态显示) */}
        {isEditMode && (
          <div className="w-[280px] flex-shrink-0 border-r border-gray-200 bg-white flex flex-col min-h-0">
            <MenuPool
              systemMenus={systemMenus}
              menuTree={menuTree}
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
            />
          </div>
        )}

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
`;

fs.writeFileSync('src/app/pages/MenuConfig.tsx', content);
