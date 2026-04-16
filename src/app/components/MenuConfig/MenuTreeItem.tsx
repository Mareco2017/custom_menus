import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { 
  GripVertical, 
  Edit2, 
  Trash2, 
  Eye, 
  EyeOff,
  ChevronDown,
  ChevronRight,
  Folder,
  FileText
} from 'lucide-react';
import { useState } from 'react';
import { Button } from '../ui/button';
import { cn } from '../ui/utils';
import type { MenuTreeNode } from '../../types/menu';
import { mockSystemMenus } from '../../data/mockData';

interface MenuTreeItemProps {
  node: MenuTreeNode;
  level: number;
  onEdit: (node: MenuTreeNode) => void;
  onDelete: (menuId: string) => void;
  onToggleVisible: (menuId: string) => void;
}

export function MenuTreeItem({ 
  node, 
  level, 
  onEdit, 
  onDelete, 
  onToggleVisible 
}: MenuTreeItemProps) {
  const [expanded, setExpanded] = useState(true);
  const hasChildren = node.children && node.children.length > 0;

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: node.menu_id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  // 获取系统菜单信息
  const systemMenu = mockSystemMenus.find(m => m.menu_id === node.menu_id);
  const displayName = node.custom_name_i18n?.['zh-CN'] || systemMenu?.menu_name || '未命名';
  const isSystem = systemMenu?.is_system || false;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "mb-2",
        level > 0 && "ml-6"
      )}
    >
      <div
        className={cn(
          "flex items-center gap-2 p-3 rounded-lg border transition-all",
          node.is_visible
            ? "border-gray-200 bg-white hover:border-blue-300 hover:shadow-sm"
            : "border-gray-200 bg-gray-50 opacity-60"
        )}
      >
        {/* 拖拽手柄 */}
        {!isSystem && (
          <div
            {...attributes}
            {...listeners}
            className="cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600"
          >
            <GripVertical className="w-4 h-4" />
          </div>
        )}

        {/* 展开/收起图标 */}
        {hasChildren ? (
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-gray-400 hover:text-gray-600"
          >
            {expanded ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )}
          </button>
        ) : (
          <div className="w-4" />
        )}

        {/* 图标 */}
        <div className="text-gray-500">
          {hasChildren ? (
            <Folder className="w-4 h-4" />
          ) : (
            <FileText className="w-4 h-4" />
          )}
        </div>

        {/* 名称 */}
        <div className="flex-1 min-w-0">
          <span className="text-sm font-medium text-gray-900 truncate block">
            {displayName}
          </span>
          {systemMenu?.feature_id && (
            <span className="text-xs text-gray-500">
              {systemMenu.feature_id}
            </span>
          )}
        </div>

        {/* 系统标识 */}
        {isSystem && (
          <span className="px-2 py-0.5 text-xs font-medium bg-gray-100 text-gray-600 rounded">
            系统
          </span>
        )}

        {/* 操作按钮 */}
        {!isSystem && (
          <div className="flex items-center gap-1">
            <Button
              size="sm"
              variant="ghost"
              onClick={() => onToggleVisible(node.menu_id)}
              title={node.is_visible ? '隐藏' : '显示'}
            >
              {node.is_visible ? (
                <Eye className="w-4 h-4" />
              ) : (
                <EyeOff className="w-4 h-4" />
              )}
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => onEdit(node)}
              title="编辑"
            >
              <Edit2 className="w-4 h-4" />
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => onDelete(node.menu_id)}
              title="删除"
              className="text-red-600 hover:text-red-700 hover:bg-red-50"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        )}
      </div>

      {/* 子节点 */}
      {hasChildren && expanded && (
        <div className="mt-2">
          {node.children.map(child => (
            <MenuTreeItem
              key={child.menu_id}
              node={child}
              level={level + 1}
              onEdit={onEdit}
              onDelete={onDelete}
              onToggleVisible={onToggleVisible}
            />
          ))}
        </div>
      )}
    </div>
  );
}
