const fs = require('fs');

const content = `import {
  BadgeInfo,
  ChevronDown,
  FolderTree,
  Link as LinkIcon,
  MousePointerClick,
  AppWindow,
  ExternalLink
} from 'lucide-react';
import { ScrollArea } from '../ui/scroll-area';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { useMemo, useState } from "react";
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { ToggleGroup, ToggleGroupItem } from '../ui/toggle-group';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Button } from '../ui/button';
import { cn } from '../ui/utils';
import { type DesignerNode, type DesignerSystemMenu, type DesignerTree, type InsertDestination, resolveNodeName, flattenTree, findNodeInTree, isDescendantNode } from '../../lib/menuDesigner';
import { getMenuIcon, menuIconOptions } from './menuIconMap';

interface MenuPropertiesPanelProps {
  isReadOnly?: boolean;
  systemMenus?: DesignerSystemMenu[];
  menuTree?: DesignerTree;
  selectedNode: DesignerNode | null;
  selectedSystemMenu?: DesignerSystemMenu;
  roleOptions: Array<{ id: string; label: string }>;
  pageOptions: Array<{ id: string; label: string; path: string }>;
  onUpdate: (menuId: string, updates: Partial<DesignerNode>) => void;
  onMove?: (menuId: string, destination: InsertDestination) => void;
}

function ReadOnlyField({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5 py-3 border-b border-slate-100 last:border-0">
      <span className="text-xs font-medium text-slate-500">{label}</span>
      <span className="text-sm text-slate-900">{value || '-'}</span>
    </div>
  );
}

export function MenuPropertiesPanel({
  isReadOnly = false,
  systemMenus,
  menuTree,
  selectedNode,
  selectedSystemMenu,
  onUpdate,
  onMove
}: MenuPropertiesPanelProps) {
  const [iconPickerOpen, setIconPickerOpen] = useState(false);

  if (!selectedNode) {
    return (
      <Card className="flex-1 flex flex-col min-h-0 border-slate-200/80 bg-white/90 shadow-[0_18px_50px_rgba(15,23,42,0.06)] overflow-hidden rounded-none border-none">
        <CardHeader className="border-b border-slate-200/80 pb-3 px-4 pt-4 z-10 bg-white">
          <div>
            <CardTitle className="text-base font-semibold text-slate-900 leading-none">菜单属性</CardTitle>
            <CardDescription className="text-xs text-slate-500 mt-1">从中间菜单树选择一个菜单后，在这里编辑它的业务属性。</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="flex h-full min-h-[420px] items-center justify-center">
          <div className="max-w-[260px] text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
              <BadgeInfo className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-base font-semibold text-slate-900">还没有选中菜单</h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              先从中间树结构中点击一个菜单项，再自定义名称、图标和路径等。
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const sourceLabel = selectedSystemMenu ? '系统菜单' : '自定义菜单';
  const defaultName = selectedSystemMenu?.menu_name_i18n?.['zh-CN'];
  const displayName = resolveNodeName(selectedNode, selectedSystemMenu);
  const defaultIcon = selectedSystemMenu?.menu_icon ?? 'Folder';
  const currentIcon = selectedNode.custom_icon ?? defaultIcon;
  const currentPath = selectedNode.custom_path ?? selectedSystemMenu?.menu_path ?? '';
  const menuType = selectedNode.menu_type ?? selectedSystemMenu?.menu_type ?? 'function';
  const openMode = selectedNode.open_mode ?? 'self';
  
  const Icon = getMenuIcon(currentIcon);

  // Determine parent node ID
  let parentId = 'root';
  if (menuTree) {
    const loc = findNodeInTree(menuTree, selectedNode.menu_id);
    if (loc?.parentId) {
      parentId = loc.parentId;
    }
  }

  // Find all possible parent groups (directories)
  const groupOptions = menuTree ? flattenTree(menuTree).filter(loc => 
    loc.node.menu_id !== selectedNode.menu_id && 
    ((loc.node.menu_type ?? 'function') === 'group') && !isDescendantNode(menuTree, selectedNode.menu_id, loc.node.menu_id)
  ) : [];

  const systemMenuOptions = useMemo(() => {
    if (!systemMenus) return [];
    
    // Calculate added menu IDs
    const addedIds = new Set<string>();
    if (menuTree) {
      const collect = (nodes: any[]) => {
        nodes.forEach((node) => {
          addedIds.add(node.menu_id);
          if (node.children?.length) {
            collect(node.children);
          }
        });
      };
      collect(menuTree.children);
    }
    
    const map = new Map(systemMenus.map(m => [m.menu_id, m]));
    
    const getFullName = (menuId: string): string => {
      const menu = map.get(menuId);
      if (!menu) return '';
      const name = menu.menu_name_i18n['zh-CN'];
      if (menu.parent_menu_id && map.has(menu.parent_menu_id)) {
        return getFullName(menu.parent_menu_id) + ' / ' + name;
      }
      if (menu.application_name) {
        return menu.application_name + ' / ' + name;
      }
      return name;
    };

    return systemMenus
      .filter(m => !m.menu_id.startsWith('custom_')) // only system menus
      .filter(m => !addedIds.has(m.menu_id) || m.menu_id === selectedNode.menu_id) // only available
      .map(m => ({
        id: m.menu_id,
        name: getFullName(m.menu_id),
        type: m.menu_type
      }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [systemMenus, menuTree, selectedNode.menu_id]);

  const handleParentChange = (newParentId: string) => {
    if (!onMove) return;
    if (newParentId === 'root') {
      onMove(selectedNode.menu_id, { position: 'root-end' });
    } else {
      onMove(selectedNode.menu_id, { position: 'inside', targetId: newParentId });
    }
  };

  const getMenuTypeName = (type: string) => {
    switch (type) {
      case 'function': return '功能菜单';
      case 'group': return '目录';
      case 'link': return '外部链接';
      default: return '未知';
    }
  };

  return (
    <Card className="flex-1 flex flex-col min-h-0 border-slate-200/80 bg-white shadow-[0_18px_50px_rgba(15,23,42,0.06)] overflow-hidden rounded-none border-none">
      <CardHeader className="border-b border-slate-200/80 pb-3 px-4 pt-4 z-10 bg-white shrink-0">
        <div className="flex items-center justify-between gap-3">
          <div>
            <CardTitle className="text-base font-semibold text-slate-900 leading-none">菜单属性</CardTitle>
            <CardDescription className="text-xs text-slate-500 mt-1">修改节点名称、路由方式等参数</CardDescription>
          </div>
          {isReadOnly && <Badge variant="secondary" className="bg-slate-100 text-slate-500">只读</Badge>}
        </div>
      </CardHeader>

      <CardContent className="flex-1 min-h-0 flex flex-col p-0">
        <ScrollArea className="flex-1 h-full">
          <div className="p-5 pb-10 space-y-8">

            {/* --- Hero Header Section --- */}
            <div className="rounded-2xl bg-gradient-to-b from-sky-50/50 to-white border border-sky-100/50 p-5 shadow-sm">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-sky-600 shadow-sm border border-sky-100/80">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <h2 className="text-lg font-semibold text-slate-900 leading-none">{displayName}</h2>
                    <p className="text-xs font-mono text-slate-400">{selectedNode.menu_id}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                   <Badge variant="outline" className={cn("text-[10px] uppercase font-semibold", selectedSystemMenu ? "border-indigo-200 bg-indigo-50 text-indigo-600" : "border-emerald-200 bg-emerald-50 text-emerald-600")}>
                    {sourceLabel}
                  </Badge>
                  <Badge variant="outline" className="border-slate-200 bg-white text-slate-500 text-[10px]">
                    {getMenuTypeName(menuType)}
                  </Badge>
                </div>
              </div>
            </div>

            {isReadOnly ? (
              // --- ReadOnly Mode View ---
              <div className="space-y-0 px-1">
                <ReadOnlyField label="菜单名称" value={displayName} />
                <ReadOnlyField label="菜单类型" value={getMenuTypeName(menuType)} />
                <ReadOnlyField label="图标" value={
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4 text-slate-500" />
                    <span className="text-slate-700">{currentIcon}</span>
                  </div>
                } />
                {menuType === 'function' && (
                  <ReadOnlyField label="关联系统功能" value={systemMenuOptions.find(m => m.id === selectedNode.menu_id)?.name} />
                )}
                {menuType === 'link' && (
                  <ReadOnlyField label="链接地址" value={
                    <a href={currentPath} target="_blank" rel="noreferrer" className="text-sky-600 hover:underline flex items-center gap-1">
                      {currentPath} <ExternalLink className="h-3 w-3" />
                    </a>
                  } />
                )}
                <ReadOnlyField label="上级菜单" value={parentId === 'root' ? '顶级菜单' : groupOptions.find(g => g.node.menu_id === parentId)?.name} />
                {menuType !== 'group' && (
                  <ReadOnlyField label="打开方式" value={openMode === 'self' ? '直接打开 (当前页)' : '新标签页打开'} />
                )}
              </div>
            ) : (
              // --- Edit Mode View ---
              <div className="space-y-8">
                
                {/* --- 1. Basic Info --- */}
                <div className="space-y-5">
                  <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
                    <h3 className="text-sm font-medium text-slate-900">基本信息</h3>
                  </div>

                  <div className="space-y-2.5">
                    <Label htmlFor="menu-name">菜单名称</Label>
                    <Input id="menu-name"
                      value={displayName}
                      className="bg-slate-50 border-slate-200 focus-visible:bg-white focus-visible:ring-sky-500/30 transition-all"
                      onChange={(event) => {
                        const nextName = event.target.value.trimStart();
                        const currentI18n = selectedNode.custom_name_i18n || {};
                        onUpdate(selectedNode.menu_id, {
                          custom_name_i18n:
                            selectedSystemMenu && nextName === defaultName && !currentI18n['en-US']
                              ? null
                              : { ...currentI18n, 'zh-CN': nextName }
                        });
                      }}
                    />
                  </div>

                  <div className="space-y-2.5">
                    <Label>菜单图标</Label>
                    <Popover open={iconPickerOpen} onOpenChange={setIconPickerOpen}>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="w-full justify-between bg-slate-50 border-slate-200 hover:bg-slate-100 hover:text-slate-900 font-normal">
                          <div className="flex items-center gap-2">
                            <Icon className="h-4 w-4 text-slate-500" />
                            <span>{currentIcon}</span>
                          </div>
                          <ChevronDown className="h-4 w-4 opacity-50" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-64 p-3" align="start">
                        <div className="grid grid-cols-4 gap-2">
                          {menuIconOptions.map((iconName) => {
                            const GridIcon = getMenuIcon(iconName);
                            const isSelected = iconName === currentIcon;
                            return (
                              <Button
                                key={iconName}
                                variant="ghost"
                                size="icon"
                                className={cn("h-10 w-10 hover:bg-sky-50 hover:text-sky-600 transition-colors", isSelected && "bg-sky-100 text-sky-700")}
                                onClick={() => {
                                  onUpdate(selectedNode.menu_id, {
                                    custom_icon: iconName === defaultIcon ? null : iconName
                                  });
                                  setIconPickerOpen(false);
                                }}
                              >
                                <GridIcon className="h-5 w-5" />
                              </Button>
                            );
                          })}
                        </div>
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>

                {/* --- 2. Behavior & Routing --- */}
                <div className="space-y-5">
                  <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
                    <h3 className="text-sm font-medium text-slate-900">行为与路由</h3>
                  </div>

                  <div className="space-y-2.5">
                    <Label>菜单类型</Label>
                    <ToggleGroup 
                      type="single" 
                      value={menuType} 
                      onValueChange={(val) => {
                        if (val) onUpdate(selectedNode.menu_id, { menu_type: val as any });
                      }}
                      className="grid grid-cols-3 gap-2 w-full p-1 bg-slate-100/80 rounded-lg border border-slate-200"
                    >
                      <ToggleGroupItem value="function" className="data-[state=on]:bg-white data-[state=on]:shadow-sm data-[state=on]:text-sky-700 text-slate-500 h-9 rounded-md transition-all text-xs font-medium">
                        <MousePointerClick className="w-3.5 h-3.5 mr-1.5" /> 功能
                      </ToggleGroupItem>
                      <ToggleGroupItem value="group" className="data-[state=on]:bg-white data-[state=on]:shadow-sm data-[state=on]:text-sky-700 text-slate-500 h-9 rounded-md transition-all text-xs font-medium">
                        <FolderTree className="w-3.5 h-3.5 mr-1.5" /> 目录
                      </ToggleGroupItem>
                      <ToggleGroupItem value="link" className="data-[state=on]:bg-white data-[state=on]:shadow-sm data-[state=on]:text-sky-700 text-slate-500 h-9 rounded-md transition-all text-xs font-medium">
                        <LinkIcon className="w-3.5 h-3.5 mr-1.5" /> 链接
                      </ToggleGroupItem>
                    </ToggleGroup>
                  </div>

                  {menuType === 'function' && (
                    <div className="space-y-2.5">
                      <Label htmlFor="menu-function">关联系统功能</Label>
                      <Select
                        value={selectedNode.menu_id}
                        onValueChange={(value) => onUpdate(selectedNode.menu_id, { menu_id: value })}
                      >
                        <SelectTrigger id="menu-function" className="bg-slate-50 border-slate-200">
                          <SelectValue placeholder="选择功能" />
                        </SelectTrigger>
                        <SelectContent>
                          {systemMenuOptions.filter(m => m.type !== 'group').map(m => (
                            <SelectItem key={m.id} value={m.id}>{m.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <p className="text-[11px] text-slate-400">选择该菜单项实际指向的内部功能模块。</p>
                    </div>
                  )}

                  {menuType === 'link' && (
                    <div className="space-y-2.5">
                      <Label htmlFor="menu-path">
                        链接地址
                        <span className="text-red-500 ml-1">*</span>
                      </Label>
                      <Input id="menu-path"
                        value={currentPath}
                        placeholder="https://"
                        required
                        className="bg-slate-50 border-slate-200"
                        onChange={(event) =>
                          onUpdate(selectedNode.menu_id, {
                            custom_path:
                              selectedSystemMenu?.menu_path === event.target.value ? null : event.target.value
                          })
                        }
                      />
                      <p className="text-[11px] text-slate-400">请输入完整的网址，包含 http:// 或 https://</p>
                    </div>
                  )}

                  {menuType !== 'group' && (
                    <div className="space-y-2.5">
                      <Label>打开方式</Label>
                      <RadioGroup
                        value={openMode}
                        onValueChange={(value) =>
                          onUpdate(selectedNode.menu_id, {
                            open_mode: value as any
                          })
                        }
                        className="grid grid-cols-2 gap-3"
                      >
                        <Label
                          htmlFor="open-self"
                          className={cn(
                            "flex flex-col items-center justify-center rounded-lg border-2 p-3 text-center transition-all cursor-pointer hover:bg-slate-50",
                            openMode === "self" ? "border-sky-500 bg-sky-50/50 text-sky-700" : "border-slate-200 text-slate-600"
                          )}
                        >
                          <RadioGroupItem value="self" id="open-self" className="sr-only" />
                          <AppWindow className={cn("mb-2 h-5 w-5", openMode === 'self' ? "text-sky-600" : "text-slate-400")} />
                          <span className="text-xs font-medium">当前窗口</span>
                        </Label>
                        <Label
                          htmlFor="open-blank"
                          className={cn(
                            "flex flex-col items-center justify-center rounded-lg border-2 p-3 text-center transition-all cursor-pointer hover:bg-slate-50",
                            openMode === "blank" ? "border-sky-500 bg-sky-50/50 text-sky-700" : "border-slate-200 text-slate-600"
                          )}
                        >
                          <RadioGroupItem value="blank" id="open-blank" className="sr-only" />
                          <ExternalLink className={cn("mb-2 h-5 w-5", openMode === 'blank' ? "text-sky-600" : "text-slate-400")} />
                          <span className="text-xs font-medium">新标签页</span>
                        </Label>
                      </RadioGroup>
                    </div>
                  )}
                </div>

                {/* --- 3. Structure --- */}
                <div className="space-y-5">
                  <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
                    <h3 className="text-sm font-medium text-slate-900">层级结构</h3>
                  </div>

                  <div className="space-y-2.5">
                    <Label htmlFor="menu-parent">上级菜单</Label>
                    <Select
                      value={parentId}
                      onValueChange={handleParentChange}
                    >
                      <SelectTrigger id="menu-parent" className="bg-slate-50 border-slate-200">
                        <SelectValue placeholder="选择上级菜单" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="root">顶级菜单</SelectItem>
                        {groupOptions.map((loc) => (
                          <SelectItem key={loc.node.menu_id} value={loc.node.menu_id}>
                            {loc.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <p className="text-[11px] text-slate-400">改变当前菜单的归属层级</p>
                  </div>
                </div>

              </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
`

fs.writeFileSync('src/app/components/MenuConfig/MenuPropertiesPanel.tsx', content);
