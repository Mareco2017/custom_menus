import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router';
import { Monitor, Smartphone, Shield } from 'lucide-react';
import { cn } from '../components/ui/utils';
import { useMenuConfig } from '../hooks/useMenuConfig';
import { getMenuIcon } from '../components/MenuConfig/menuIconMap';

type ViewMode = 'pc' | 'mobile';

interface MenuNode {
  id: string;
  name: string;
  icon: string;
  path?: string;
  children: MenuNode[];
}

function MenuItem({ node, level = 0, isActive, isCollapsed }: { 
  node: MenuNode; 
  level?: number;
  isActive?: boolean;
  isCollapsed?: boolean;
}) {
  const hasChildren = node.children.length > 0;
  const Icon = getMenuIcon(node.icon || 'FileText');

  if (hasChildren) {
    return (
      <div>
        <div className={cn(
          "flex items-center gap-2 py-2 px-3 text-sm",
          level === 0 ? "font-medium text-gray-900" : "text-gray-600"
        )}>
          <Icon className="w-4 h-4 flex-shrink-0" />
          {!isCollapsed && <span>{node.name}</span>}
        </div>
        {!isCollapsed && (
          <div className="ml-2">
            {node.children.map(child => (
              <MenuItem key={child.id} node={child} level={level + 1} isCollapsed={isCollapsed} />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={cn(
      "flex items-center gap-2 py-2 px-3 text-sm transition-colors",
      isActive ? "bg-blue-50 text-blue-600" : "text-gray-600 hover:bg-gray-50",
      isCollapsed && "justify-center px-2"
    )}>
      <Icon className="w-4 h-4 flex-shrink-0" />
      {!isCollapsed && <span>{node.name}</span>}
    </div>
  );
}

function PcPreview({ menus }: { menus: MenuNode[] }) {
  return (
    <div className="flex h-full bg-gray-100">
      {/* 侧边栏 */}
      <div className="w-56 bg-white border-r border-gray-200 flex flex-col">
        <div className="h-14 flex items-center px-4 border-b border-gray-200">
          <span className="font-semibold text-gray-900">后台管理</span>
        </div>
        <div className="flex-1 overflow-y-auto py-2">
          {menus.map(node => (
            <MenuItem key={node.id} node={node} />
          ))}
        </div>
      </div>
      {/* 主内容区 */}
      <div className="flex-1 p-6">
        <div className="bg-white rounded-lg h-full shadow-sm p-6">
          <div className="text-gray-400 text-center">
            <Monitor className="w-16 h-16 mx-auto mb-4" />
            <p>PC 端预览区域</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function MobilePreview({ menus }: { menus: MenuNode[] }) {
  return (
    <div className="flex justify-center items-center h-full bg-gray-100 p-4">
      <div className="w-[375px] h-[667px] bg-white rounded-3xl shadow-xl overflow-hidden border-8 border-gray-800 flex flex-col">
        {/* 手机状态栏 */}
        <div className="h-6 bg-gray-900 flex items-center justify-center">
          <div className="w-20 h-3 bg-gray-800 rounded-full" />
        </div>
        {/* 手机标题栏 */}
        <div className="h-12 flex items-center justify-center border-b border-gray-200">
          <span className="font-semibold text-gray-900">移动端</span>
        </div>
        {/* 手机内容区 */}
        <div className="flex-1 overflow-y-auto py-2">
          {menus.map(node => (
            <MenuItem key={node.id} node={node} isCollapsed />
          ))}
        </div>
        {/* 手机底部导航 */}
        <div className="h-14 border-t border-gray-200 flex items-center justify-around">
          <div className="w-8 h-8 bg-gray-100 rounded" />
          <div className="w-8 h-8 bg-gray-100 rounded" />
          <div className="w-8 h-8 bg-gray-100 rounded" />
        </div>
      </div>
    </div>
  );
}

export function MenuPreviewPage() {
  const [searchParams] = useSearchParams();
  const roleId = searchParams.get('role') || 'admin';
  
  const { menuTree, systemMenus, roles, roleOptions } = useMenuConfig();
  
  const [viewMode, setViewMode] = useState<ViewMode>('pc');

  const previewMenus = useMemo(() => {
    const transformToTree = (nodes: any[]): MenuNode[] => {
      return nodes.map(node => {
        const systemMenu = systemMenus.find(m => m.menu_id === node.menu_id);
        return {
          id: node.menu_id,
          name: node.custom_name_i18n?.['zh-CN'] || systemMenu?.menu_name || node.menu_id,
          icon: node.custom_icon || systemMenu?.menu_icon || 'FileText',
          path: node.custom_path || systemMenu?.menu_path,
          children: node.children?.length ? transformToTree(node.children) : []
        };
      }).filter(node => node.children?.length > 0 || node.path);
    };

    return transformToTree(menuTree.children);
  }, [menuTree, systemMenus]);

  const currentRole = roles[roleId] || roles[roleOptions[0]?.id];

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-gray-100">
      {/* 顶部工具栏 */}
      <div className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <Shield className="w-5 h-5 text-blue-600" />
          <span className="font-medium text-gray-900">菜单预览</span>
          <span className="text-gray-400">|</span>
          <span className="text-sm text-gray-500">角色: {currentRole?.role_name || '管理员'}</span>
        </div>
        
        <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => setViewMode('pc')}
            className={cn(
              "flex items-center gap-2 px-3 py-1.5 rounded-md text-sm transition-colors",
              viewMode === 'pc' ? "bg-white shadow text-gray-900" : "text-gray-600 hover:text-gray-900"
            )}
          >
            <Monitor className="w-4 h-4" />
            PC 端
          </button>
          <button
            onClick={() => setViewMode('mobile')}
            className={cn(
              "flex items-center gap-2 px-3 py-1.5 rounded-md text-sm transition-colors",
              viewMode === 'mobile' ? "bg-white shadow text-gray-900" : "text-gray-600 hover:text-gray-900"
            )}
          >
            <Smartphone className="w-4 h-4" />
            移动端
          </button>
        </div>
      </div>

      {/* 预览内容 */}
      <div className="flex-1 overflow-hidden">
        {viewMode === 'pc' ? (
          <PcPreview menus={previewMenus} />
        ) : (
          <MobilePreview menus={previewMenus} />
        )}
      </div>
    </div>
  );
}
