import { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router';
import { 
  Menu, 
  ChevronDown, 
  ChevronRight,
  GraduationCap,
  BookOpen,
  FileText,
  ClipboardList,
  Calendar,
  UserPlus,
  BarChart3,
  PieChart,
  Users,
  User,
  Settings,
  Layout as LayoutIcon,
  Shield,
  Home,
  Star,
  MoreHorizontal,
  ChevronsLeft,
  ChevronsRight,
  List,
  Building2,
  Smartphone,
  Monitor,
  FileBarChart
} from 'lucide-react';
import { cn } from './ui/utils';
import { useMenuRenderer } from '../hooks/useMenuRenderer';
import { TopBar } from './TopBar';
import { TabBar, Tab } from './TabBar';

// 图标映射
const iconMap: Record<string, any> = {
  GraduationCap,
  BookOpen,
  FileText,
  ClipboardList,
  Calendar,
  UserPlus,
  BarChart3,
  PieChart,
  Users,
  User,
  Settings,
  Layout: LayoutIcon,
  Shield,
  Home,
  Building2,
  Smartphone,
  Monitor,
  FileBarChart,
  Menu
};

// 右侧子菜单项组件
function SubMenuItem({ 
  item, 
  level = 0, 
  favorites,
  onToggleFavorite,
  isCollapsed = false
}: any) {
  const [expanded, setExpanded] = useState(true);
  const location = useLocation();
  const hasChildren = item.children && item.children.length > 0;
  const isActive = item.path && location.pathname === item.path;
  const isFavorite = favorites.has(item.id);

  // 如果是折叠状态，只在level 0时显示图标
  if (isCollapsed) {
    // 只显示一级菜单项的图标
    if (level === 0 && hasChildren) {
      const Icon = item.icon && iconMap[item.icon];
      // 检查子级是否有激活项
      const hasActiveChild = (menu: any): boolean => {
        if (menu.path && location.pathname === menu.path) return true;
        if (menu.children) {
          return menu.children.some((child: any) => hasActiveChild(child));
        }
        return false;
      };
      const isGroupActive = hasActiveChild(item);
      
      return (
        <button
          className={cn(
            "w-full flex items-center justify-center py-3 transition-colors",
            isGroupActive
              ? "bg-blue-50 text-blue-600"
              : "text-gray-500 hover:bg-gray-50"
          )}
          title={item.name}
        >
          {Icon && <Icon className={cn(
            "w-5 h-5",
            isGroupActive ? "text-blue-600" : "text-gray-500"
          )} />}
        </button>
      );
    }
    // 只显示level 0且有path的叶子节点
    if (level === 0 && item.path) {
      const Icon = item.icon && iconMap[item.icon];
      return (
        <Link
          to={item.path}
          className={cn(
            "w-full flex items-center justify-center py-3 transition-colors",
            isActive
              ? "bg-blue-50 text-blue-600"
              : "text-gray-500 hover:bg-gray-50"
          )}
          title={item.name}
        >
          {Icon && <Icon className={cn(
            "w-5 h-5",
            isActive ? "text-blue-600" : "text-gray-500"
          )} />}
        </Link>
      );
    }
    // 折叠状态下不显示其他层级
    return null;
  }

  // 计算缩进和对齐
  // 一级（level 0）：图标左边距16px，图标16px，间隔8px，文字从40px开始
  // 二级（level 1）：箭头左边距17px（对齐一级图标中心），箭头14px，间隔9px，文字从40px开始
  // 三级（level 2）：箭头左边距17px（对齐二级箭头），箭头14px，间隔9px，文字从40px开始
  // 四级（level 3）：左边距56px（额外缩进16px）
  
  // 有子菜单的项目的左边距
  const groupPaddingLeft = level === 0 ? 16 : level >= 3 ? 56 : 17;
  // 叶子节点的左边距（让文字对齐）
  const leafPaddingLeft = level >= 2 ? 56 : 40;
  
  const gapClass = level === 0 ? "gap-2" : "gap-[9px]";

  // 获取图标
  const Icon = item.icon && iconMap[item.icon];

  // 如果有子菜单（分组）
  if (hasChildren) {
    return (
      <div className="mb-0.5">
        <button
          onClick={() => setExpanded(!expanded)}
          className={cn(
            "w-full flex items-center transition-colors text-sm group relative",
            gapClass,
            level === 0 
              ? "text-gray-900 hover:bg-gray-50 font-medium py-2.5" 
              : "text-gray-500 hover:bg-gray-50 py-2.5"
          )}
          style={{ paddingLeft: `${groupPaddingLeft}px` }}
        >
          {level === 0 && Icon && (
            <Icon className="w-4 h-4 text-gray-500 flex-shrink-0" />
          )}
          {level > 0 && (
            <ChevronRight 
              className={cn(
                "w-3.5 h-3.5 text-gray-400 transition-transform flex-shrink-0",
                expanded && "rotate-90"
              )}
            />
          )}
          <span className="flex-1 text-left">{item.name}</span>
          {level === 0 && (
            <ChevronDown 
              className={cn(
                "w-4 h-4 text-gray-400 mr-3 transition-transform flex-shrink-0",
                !expanded && "-rotate-90"
              )}
            />
          )}
        </button>
        {expanded && (
          <div className="relative">
            {/* 二级和三级菜单展开时显示竖线 */}
            {(level === 1 || level === 2) && (
              <div 
                className="absolute top-0 bottom-0 w-px bg-gray-200"
                style={{ left: `${17 + 7}px` }} // 箭头左边距 + 箭头宽度的一半
              />
            )}
            {item.children.map((child: any) => (
              <SubMenuItem
                key={child.id}
                item={child}
                level={level + 1}
                favorites={favorites}
                onToggleFavorite={onToggleFavorite}
                isCollapsed={isCollapsed}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  // 叶子节点
  if (item.path) {
    return (
      <Link
        to={item.path}
        className={cn(
          "flex items-center gap-2 py-2.5 pr-3 transition-all text-sm group relative",
          isActive
            ? "bg-blue-50/50 text-blue-600"
            : "text-gray-600 hover:bg-gray-50"
        )}
        style={{ paddingLeft: `${leafPaddingLeft}px` }}
      >
        <span className="flex-1">{item.name}</span>
        <button
          onClick={(e) => {
            e.preventDefault();
            onToggleFavorite?.(item.id);
          }}
          className={cn(
            "transition-opacity flex-shrink-0",
            isFavorite ? "opacity-100" : "opacity-0 group-hover:opacity-100"
          )}
        >
          <Star className={cn(
            "w-3.5 h-3.5",
            isFavorite ? "text-yellow-500 fill-yellow-500" : "text-gray-400"
          )} />
        </button>
      </Link>
    );
  }

  return null;
}

export function MainLayout() {
  const [favorites, setFavorites] = useState<Set<string>>(new Set(['menu_exam_signup', 'menu_exercise_import']));
  const [selectedMenu, setSelectedMenu] = useState<string | null>(null);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isSubMenuCollapsed, setIsSubMenuCollapsed] = useState(false);
  const [tabs, setTabs] = useState<Tab[]>([]);
  const location = useLocation();
  const { renderedMenus, systemMenus } = useMenuRenderer();

  // 当路径变化时，自动添加到标签页
  useEffect(() => {
    if (location.pathname === '/') return; // 首页不添加标签
    
    // 查找当前路径对应的菜单项
    const findMenuByPath = (menus: any[], path: string): any => {
      for (const menu of menus) {
        if (menu.path === path) return menu;
        if (menu.children) {
          const found = findMenuByPath(menu.children, path);
          if (found) return found;
        }
      }
      return null;
    };

    const menuItem = findMenuByPath(renderedMenus, location.pathname) 
      || findMenuByPath(systemMenus, location.pathname);
    if (menuItem) {
      // 检查是否已存在
      const exists = tabs.some(tab => tab.path === location.pathname);
      if (!exists) {
        const newTab: Tab = {
          id: menuItem.id,
          name: menuItem.name,
          path: menuItem.path
        };
        setTabs(prev => [...prev, newTab]);
      }
    }
  }, [location.pathname, renderedMenus, systemMenus, tabs]);

  const handleCloseTab = (tabId: string) => {
    setTabs(prev => {
      const newTabs = prev.filter(tab => tab.id !== tabId);
      
      // 如果关闭的是当前标签页，跳转到最后一个标签或首页
      const closedTab = prev.find(tab => tab.id === tabId);
      if (closedTab && location.pathname === closedTab.path) {
        if (newTabs.length > 0) {
          window.location.href = newTabs[newTabs.length - 1].path;
        } else {
          window.location.href = '/';
        }
      }
      
      return newTabs;
    });
  };

  const toggleFavorite = (menuId: string) => {
    setFavorites(prev => {
      const next = new Set(prev);
      if (next.has(menuId)) {
        next.delete(menuId);
      } else {
        next.add(menuId);
      }
      return next;
    });
  };

  // 获取收藏的菜单项
  const getFavoriteItems = () => {
    const items: any[] = [];
    const collectFavorites = (menus: any[]) => {
      menus.forEach(menu => {
        if (favorites.has(menu.id) && menu.path) {
          items.push(menu);
        }
        if (menu.children) {
          collectFavorites(menu.children);
        }
      });
    };
    collectFavorites(renderedMenus);
    return items;
  };

  const favoriteItems = getFavoriteItems();

  // 查找选中的菜单项
  const selectedMenuItem = [...renderedMenus, ...systemMenus].find(m => m.id === selectedMenu);

  const isHomePage = location.pathname === '/';
  const isFavoritesMode = selectedMenu === 'favorites';

  return (
    <div className="flex flex-col h-screen bg-[#F2F5F9]">
      {/* 顶部工具栏 - 通栏 */}
      <TopBar />
      
      {/* 下方：左侧菜单 + 内容区 */}
      <div className="flex flex-1 overflow-hidden">
        {/* 左侧一级菜单 */}
        <aside className={cn(
          "bg-[#F2F5F9] flex flex-col transition-all duration-300",
          isCollapsed ? "w-[60px]" : "w-[160px]"
        )}>
          {/* 固定顶部菜单 */}
          <div className="border-b border-gray-200">
            {/* 首页 */}
            <Link
              to="/"
              onClick={() => setSelectedMenu(null)}
              className={cn(
                "flex items-center gap-3 px-4 py-3 transition-colors text-sm",
                isHomePage && !selectedMenu
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-700 hover:bg-gray-200"
              )}
            >
              <Home className={cn(
                "w-4 h-4 flex-shrink-0",
                isHomePage && !selectedMenu ? "text-blue-600" : "text-gray-500"
              )} />
              {!isCollapsed && <span>首页</span>}
            </Link>

            {/* 常用导航 */}
            <button
              onClick={() => setSelectedMenu(selectedMenu === 'favorites' ? null : 'favorites')}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 transition-colors text-sm",
                isFavoritesMode
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-700 hover:bg-gray-200"
              )}
            >
              <Star className={cn(
                "w-4 h-4 flex-shrink-0",
                isFavoritesMode ? "text-blue-600" : "text-gray-500"
              )} />
              {!isCollapsed && <span>常用导航</span>}
            </button>
          </div>

          {/* 中间自定义菜单区域 */}
          <nav className="flex-1 overflow-y-auto py-2">
            {renderedMenus.map(item => {
              const Icon = iconMap[item.icon] || BookOpen;
              const isSelected = selectedMenu === item.id;
              const hasChildren = item.children && item.children.length > 0;

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    if (hasChildren) {
                      setSelectedMenu(isSelected ? null : item.id);
                    } else if (item.path) {
                      // 如果没有子菜单，直接跳转
                      window.location.href = item.path;
                    }
                  }}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 transition-colors text-sm",
                    isSelected
                      ? "bg-white text-blue-600 rounded-lg"
                      : "text-gray-700 hover:bg-gray-200"
                  )}
                >
                  <Icon className={cn(
                    "w-4 h-4 flex-shrink-0",
                    isSelected ? "text-blue-600" : "text-gray-500"
                  )} />
                  {!isCollapsed && <span className="flex-1 text-left">{item.name}</span>}
                </button>
              );
            })}
          </nav>

          {/* 固定底部菜单 */}
          <div>
            {systemMenus.map(item => {
              const Icon = iconMap[item.icon] || Settings;
              const isSelected = selectedMenu === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedMenu(isSelected ? null : item.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 transition-colors text-sm",
                    isSelected
                      ? "bg-white text-blue-600 rounded-lg"
                      : "text-gray-700 hover:bg-gray-200"
                  )}
                >
                  <Icon className={cn(
                    "w-4 h-4 flex-shrink-0",
                    isSelected ? "text-blue-600" : "text-gray-500"
                  )} />
                  {!isCollapsed && <span className="flex-1 text-left">{item.name}</span>}
                </button>
              );
            })}
            
            {/* 收起按钮 */}
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="w-full flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-200 transition-colors text-sm border-t border-gray-200 bg-[#F2F5F9]"
            >
              {isCollapsed ? (
                <>
                  <ChevronsRight className="w-4 h-4 flex-shrink-0 mx-auto" />
                </>
              ) : (
                <>
                  <ChevronsLeft className="w-4 h-4 flex-shrink-0" />
                  <span>收起</span>
                </>
              )}
            </button>
          </div>
        </aside>

        {/* 二级菜单 + 主内容区容器 */}
        <div className="flex flex-1 overflow-hidden bg-white rounded-[15px] mx-[15px] mb-[15px]">
          {/* 右侧二级菜单面板 */}
          {(selectedMenuItem || isFavoritesMode) && (
            <aside className={cn(
              "bg-white border-r border-gray-200 flex flex-col transition-all duration-300",
              isSubMenuCollapsed ? "w-[60px]" : "w-[240px]"
            )}>
              {/* 面板头部 */}
              <div className={cn(
                "h-14 flex items-center border-b border-gray-200",
                isSubMenuCollapsed ? "justify-center px-2" : "justify-between px-4"
              )}>
                {!isSubMenuCollapsed && (
                  <span className="text-sm font-medium text-gray-900">
                    {isFavoritesMode ? '常用导航' : selectedMenuItem?.name}
                  </span>
                )}
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setIsSubMenuCollapsed(!isSubMenuCollapsed)}
                    className="p-1 hover:bg-gray-100 rounded transition-colors"
                    title={isSubMenuCollapsed ? "展开" : "折叠"}
                  >
                    {isSubMenuCollapsed ? (
                      <ChevronsRight className="w-4 h-4 text-gray-500" />
                    ) : (
                      <ChevronsLeft className="w-4 h-4 text-gray-500" />
                    )}
                  </button>
                </div>
              </div>

              {/* 面板内容 */}
              <div className="flex-1 overflow-y-auto">
                {isFavoritesMode ? (
                  // 常用导航视图
                  <div className="py-2">
                    {favoriteItems.length === 0 ? (
                      <div className={cn(
                        "flex flex-col items-center justify-center p-6 text-center",
                        isSubMenuCollapsed && "px-2"
                      )}>
                        <Star className={cn(
                          "text-gray-300 mb-3",
                          isSubMenuCollapsed ? "w-6 h-6" : "w-12 h-12"
                        )} />
                        {!isSubMenuCollapsed && (
                          <>
                            <p className="text-sm text-gray-500">暂无常用导航</p>
                            <p className="text-xs text-gray-400 mt-1">
                              在菜单项上点击星标添加
                            </p>
                          </>
                        )}
                      </div>
                    ) : (
                      favoriteItems.map((item) => {
                        const isActive = item.path && location.pathname === item.path;
                        // 获取图标
                        const getItemIcon = (menuItem: any): any => {
                          // 尝试从当前项或递归查找父级来获取图标
                          const findInTree = (menus: any[], id: string): any => {
                            for (const menu of menus) {
                              if (menu.id === id) return menu.icon;
                              if (menu.children) {
                                const found = findInTree(menu.children, id);
                                if (found) return found;
                              }
                            }
                            return null;
                          };
                          return findInTree(renderedMenus, menuItem.id) || 'List';
                        };
                        const itemIconName = getItemIcon(item);
                        const ItemIcon = iconMap[itemIconName] || List;
                        
                        return (
                          <Link
                            key={item.id}
                            to={item.path}
                            className={cn(
                              "flex items-center gap-2 transition-all text-sm group relative",
                              isSubMenuCollapsed ? "justify-center px-2 py-3" : "px-4 py-2",
                              isActive
                                ? "bg-blue-50 text-blue-600"
                                : "text-gray-700 hover:bg-gray-50"
                            )}
                            title={isSubMenuCollapsed ? item.name : undefined}
                          >
                            <ItemIcon className={cn(
                              "flex-shrink-0",
                              isSubMenuCollapsed ? "w-5 h-5" : "w-4 h-4",
                              isActive ? "text-blue-600" : "text-gray-500"
                            )} />
                            {!isSubMenuCollapsed && (
                              <>
                                <span className="flex-1">{item.name}</span>
                                <button
                                  onClick={(e) => {
                                    e.preventDefault();
                                    toggleFavorite(item.id);
                                  }}
                                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                  <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                                </button>
                              </>
                            )}
                          </Link>
                        );
                      })
                    )}
                  </div>
                ) : (
                  // 子菜单树形视图
                  <div className="py-2">
                    {selectedMenuItem?.children?.map((child: any) => (
                      <SubMenuItem
                        key={child.id}
                        item={child}
                        level={0}
                        favorites={favorites}
                        onToggleFavorite={toggleFavorite}
                        isCollapsed={isSubMenuCollapsed}
                      />
                    ))}
                  </div>
                )}
              </div>
            </aside>
          )}

          {/* 主内容区 */}
          <main className="flex-1 overflow-hidden flex flex-col min-h-0">
            <TabBar tabs={tabs} onCloseTab={handleCloseTab} />
            <div className="flex-1 overflow-auto relative flex flex-col min-h-0">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
