import { useMemo, useState } from 'react';
import { AppWindow, ChevronRight, Package, Search } from 'lucide-react';

import { CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { ScrollArea } from '../ui/scroll-area';
import { Badge } from '../ui/badge';
import type { DesignerSystemMenu, DesignerTree } from '../../lib/menuDesigner';
import { getTreeMenuIds } from '../../lib/menuPreset';
import { buildAppGroups } from './MenuPool';
import { getMenuIcon } from './menuIconMap';

interface PresetMenuPoolProps {
  systemMenus: DesignerSystemMenu[];
  menuTree: DesignerTree;
  onDragStart: (menuId: string) => void;
  onDragEnd: () => void;
}

function PresetMenuItemRow({
  menu,
  isAdded,
  onDragStart,
  onDragEnd
}: {
  menu: DesignerSystemMenu;
  isAdded: boolean;
  onDragStart: (menuId: string) => void;
  onDragEnd: () => void;
}) {
  const Icon = getMenuIcon(menu.menu_icon || 'FileText');

  return (
    <div
      className={[
        'flex items-center gap-2 px-3 py-2 rounded-lg transition-all my-0.5 border',
        isAdded
          ? 'border-transparent bg-slate-50/70 opacity-70'
          : 'cursor-grab active:cursor-grabbing border-transparent hover:border-slate-200 hover:bg-slate-50/80'
      ].join(' ')}
    >
      <div
        draggable={!isAdded}
        onDragStart={(event) => {
          if (isAdded) {
            return;
          }

          event.dataTransfer.effectAllowed = 'copy';
          event.dataTransfer.setData('text/plain', menu.menu_id);
          onDragStart(menu.menu_id);
        }}
        onDragEnd={onDragEnd}
        className={[
          'flex items-center gap-2 flex-1 min-w-0',
          isAdded ? 'cursor-not-allowed' : 'cursor-grab active:cursor-grabbing'
        ].join(' ')}
      >
        <div className="flex items-center justify-center w-5 h-5 rounded bg-gray-100/80 text-gray-600">
          <Icon className="w-3 h-3" />
        </div>
        <span className="text-sm text-gray-700 flex-1 truncate">{menu.menu_name}</span>
      </div>

      {isAdded ? (
        <Badge
          variant="outline"
          className="text-[10px] px-1.5 bg-emerald-50 text-emerald-700 border-emerald-200"
        >
          已添加
        </Badge>
      ) : null}
    </div>
  );
}

function PresetFeatureGroupItem({
  featureName,
  menus,
  addedMenuIds,
  onDragStart,
  onDragEnd,
  searchKeyword
}: {
  featureName: string;
  menus: DesignerSystemMenu[];
  addedMenuIds: Set<string>;
  onDragStart: (menuId: string) => void;
  onDragEnd: () => void;
  searchKeyword: string;
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  const filteredMenus = useMemo(() => {
    if (!searchKeyword) {
      return menus;
    }

    const keyword = searchKeyword.toLowerCase();
    return menus.filter(
      (menu) =>
        menu.menu_name.toLowerCase().includes(keyword) ||
        featureName.toLowerCase().includes(keyword)
    );
  }, [featureName, menus, searchKeyword]);

  if (filteredMenus.length === 0) {
    return null;
  }

  return (
    <div className="mb-1.5">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center gap-1.5 w-full px-2 py-1.5 hover:bg-gray-100/80 rounded-md transition-colors group"
      >
        <ChevronRight className={`w-3.5 h-3.5 text-gray-400 transition-transform group-hover:text-gray-600 ${isExpanded ? 'rotate-90' : ''}`} />
        <Package className="w-3.5 h-3.5 text-indigo-400" />
        <span className="text-xs font-medium text-gray-700">{featureName}</span>
        <Badge variant="secondary" className="text-[10px] py-0 px-1.5 ml-auto h-4 bg-gray-100/80 text-gray-500 font-normal">
          {filteredMenus.length}
        </Badge>
      </button>

      {isExpanded && (
        <div className="ml-5 mt-1 border-l-2 border-gray-100/80 pl-2">
          {filteredMenus.map((menu) => (
            <PresetMenuItemRow
              key={menu.menu_id}
              menu={menu}
              isAdded={addedMenuIds.has(menu.menu_id)}
              onDragStart={onDragStart}
              onDragEnd={onDragEnd}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function PresetAppGroupItem({
  appName,
  features,
  addedMenuIds,
  onDragStart,
  onDragEnd,
  searchKeyword
}: {
  appName: string;
  features: Array<{ featureId: string; featureName: string; menus: DesignerSystemMenu[] }>;
  addedMenuIds: Set<string>;
  onDragStart: (menuId: string) => void;
  onDragEnd: () => void;
  searchKeyword: string;
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  const hasVisibleFeatures = useMemo(() => {
    if (!searchKeyword) {
      return true;
    }

    const keyword = searchKeyword.toLowerCase();
    return appName.toLowerCase().includes(keyword) || features.some((feature) =>
      feature.featureName.toLowerCase().includes(keyword) ||
      feature.menus.some((menu) => menu.menu_name.toLowerCase().includes(keyword))
    );
  }, [appName, features, searchKeyword]);

  if (!hasVisibleFeatures) {
    return null;
  }

  return (
    <div className="mb-[10px]">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center gap-2 w-full px-3 py-2 hover:bg-slate-100/60 rounded-lg transition-colors bg-slate-50/80 border border-slate-100 group"
      >
        <ChevronRight className={`w-4 h-4 text-slate-400 transition-transform group-hover:text-slate-600 ${isExpanded ? 'rotate-90' : ''}`} />
        <AppWindow className="w-4 h-4 text-sky-500" />
        <span className="text-sm font-semibold text-slate-900">{appName}</span>
      </button>

      {isExpanded && (
        <div className="ml-1 mt-2 space-y-1">
          {features.map((feature) => (
            <PresetFeatureGroupItem
              key={feature.featureId}
              featureName={feature.featureName}
              menus={feature.menus}
              addedMenuIds={addedMenuIds}
              onDragStart={onDragStart}
              onDragEnd={onDragEnd}
              searchKeyword={searchKeyword}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function PresetMenuPool({
  systemMenus,
  menuTree,
  onDragStart,
  onDragEnd
}: PresetMenuPoolProps) {
  const [keyword, setKeyword] = useState('');
  const appGroups = useMemo(() => buildAppGroups(systemMenus), [systemMenus]);
  const addedMenuIds = useMemo(() => getTreeMenuIds(menuTree), [menuTree]);

  return (
    <div className="flex-1 flex flex-col min-h-0">
      <CardHeader className="border-b border-slate-200/80 pb-3 px-4 pt-4 z-10 bg-white">
        <div>
          <CardTitle className="text-base font-semibold text-slate-900 leading-none">菜单池</CardTitle>
          <CardDescription className="text-xs text-slate-500 mt-1">
            支持拖拽至预设菜单中编排层级和顺序。
          </CardDescription>
        </div>
      </CardHeader>

      <div className="flex-1 flex flex-col p-4 min-h-0 bg-white">
        <div className="relative mb-4">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
            className="border-slate-200 bg-slate-50/80 pl-9 text-sm rounded-[10px] shadow-sm"
            placeholder="搜索菜单"
          />
        </div>

        <ScrollArea className="flex-1 min-h-0 -mx-2 px-2">
          <div className="pb-4">
            {appGroups.map((app) => (
              <PresetAppGroupItem
                key={app.appName}
                appName={app.appName}
                features={app.features}
                addedMenuIds={addedMenuIds}
                onDragStart={onDragStart}
                onDragEnd={onDragEnd}
                searchKeyword={keyword}
              />
            ))}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
