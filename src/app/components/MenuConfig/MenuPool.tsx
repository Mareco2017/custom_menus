import { useMemo, useState } from 'react';
import { Search, ChevronRight, Package, AppWindow } from 'lucide-react';

import { Badge } from '../ui/badge';
import { CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Input } from '../ui/input';
import { ScrollArea } from '../ui/scroll-area';
import type { DesignerSystemMenu, DesignerTree } from '../../lib/menuDesigner';
import { getMenuIcon } from './menuIconMap';

export interface AppGroup {
  appName: string;
  features: FeatureGroup[];
}

export interface FeatureGroup {
  featureId: string;
  featureName: string;
  menus: DesignerSystemMenu[];
}

interface MenuPoolProps {
  systemMenus: DesignerSystemMenu[];
  menuTree: DesignerTree;
  onDragStart: (menuId: string) => void;
  onDragEnd: () => void;
  title?: string;
  description?: string;
}

function collectAddedMenuIds(tree: DesignerTree): Set<string> {
  const ids = new Set<string>();
  const collect = (nodes: any[]) => {
    nodes.forEach(node => {
      ids.add(node.menu_id);
      if (node.children?.length) {
        collect(node.children);
      }
    });
  };
  collect(tree.children);
  return ids;
}

export function buildAppGroups(menus: DesignerSystemMenu[]): AppGroup[] {
  const appMap = new Map<string, Map<string, DesignerSystemMenu[]>>();
  const featureNames: Record<string, string> = {
    course_mgmt: '课程管理',
    exam_mgmt: '考试管理',
    question_mgmt: '题库管理',
    paper_mgmt: '试卷管理',
    homework_mgmt: '作业管理',
    file_mgmt: '文件管理',
    practice_script_mgmt: '话术陪练',
    practice_scenario_mgmt: '情景陪练',
    practice_record_mgmt: '陪练记录',
    practice_basic_data: '基础数据',
    project_map: '项目地图',
    signup_mgmt: '报名管理',
    training_plan: '培训计划',
    report_mgmt: '学习报表',
    student_mgmt: '学员管理',
    certificate_mgmt: '证书管理'
  };

  menus.forEach(menu => {
    if (menu.menu_type === 'group' || !menu.feature_id) return;
    
    const appName = menu.application_name || '其他应用';
    const featureId = menu.feature_id;
    
    if (!appMap.has(appName)) {
      appMap.set(appName, new Map());
    }
    
    const featureMap = appMap.get(appName)!;
    const existing = featureMap.get(featureId) || [];
    existing.push(menu);
    featureMap.set(featureId, existing);
  });

  return Array.from(appMap.entries()).map(([appName, featureMap]) => ({
    appName,
    features: Array.from(featureMap.entries()).map(([featureId, menus]) => ({
      featureId,
      featureName: featureNames[featureId] || featureId,
      menus: menus.sort((a, b) => (a.default_sort_order || 0) - (b.default_sort_order || 0))
    })).sort((a, b) => {
      const order: Record<string, number> = {
        course_mgmt: 1, exam_mgmt: 2, question_mgmt: 3, paper_mgmt: 4, homework_mgmt: 5, file_mgmt: 6, practice_script_mgmt: 7, practice_scenario_mgmt: 8, practice_record_mgmt: 9, practice_basic_data: 10,
        project_map: 11, signup_mgmt: 12, training_plan: 13, report_mgmt: 14, student_mgmt: 15, certificate_mgmt: 16
      };
      return (order[a.featureId] || 99) - (order[b.featureId] || 99);
    })
  })).sort((a, b) => {
    if (a.appName === '其他应用') return 1;
    if (b.appName === '其他应用') return -1;
    return a.appName.localeCompare(b.appName);
  });
}

function MenuItemRow({ 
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
      draggable={!isAdded}
      onDragStart={(event) => {
        if (isAdded) return;
        event.dataTransfer.effectAllowed = 'copy';
        event.dataTransfer.setData('text/plain', menu.menu_id);
        onDragStart(menu.menu_id);
      }}
      onDragEnd={onDragEnd}
      className={[
        'flex items-center gap-2 px-3 py-1.5 rounded-lg cursor-grab transition-all my-0.5',
        isAdded 
          ? 'bg-gray-50 opacity-50 cursor-not-allowed' 
          : 'hover:bg-blue-50 hover:shadow-sm active:cursor-grabbing border border-transparent hover:border-blue-100'
      ].join(' ')}
    >
      <div className="flex items-center justify-center w-5 h-5 rounded bg-gray-100/80 text-gray-600">
        <Icon className="w-3 h-3" />
      </div>
      <span className="text-sm text-gray-700 flex-1 truncate">{menu.menu_name}</span>
      {isAdded && (
        <Badge variant="outline" className="text-[10px] px-1.5 bg-gray-100 border-gray-200">
          已加
        </Badge>
      )}
    </div>
  );
}

function FeatureGroupItem({ 
  group, 
  addedIds, 
  onDragStart, 
  onDragEnd,
  searchKeyword
}: { 
  group: FeatureGroup;
  addedIds: Set<string>;
  onDragStart: (menuId: string) => void;
  onDragEnd: () => void;
  searchKeyword: string;
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const filteredMenus = useMemo(() => {
    if (!searchKeyword) return group.menus;
    const keyword = searchKeyword.toLowerCase();
    return group.menus.filter(m => 
      m.menu_name.toLowerCase().includes(keyword) ||
      group.featureName.toLowerCase().includes(keyword)
    );
  }, [group, searchKeyword]);

  if (filteredMenus.length === 0) return null;

  return (
    <div className="mb-1.5">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center gap-1.5 w-full px-2 py-1.5 hover:bg-gray-100/80 rounded-md transition-colors group"
      >
        <ChevronRight className={`w-3.5 h-3.5 text-gray-400 transition-transform group-hover:text-gray-600 ${isExpanded ? 'rotate-90' : ''}`} />
        <Package className="w-3.5 h-3.5 text-indigo-400" />
        <span className="text-xs font-medium text-gray-700">{group.featureName}</span>
        <Badge variant="secondary" className="text-[10px] py-0 px-1.5 ml-auto h-4 bg-gray-100/80 text-gray-500 font-normal">
          {filteredMenus.length}
        </Badge>
      </button>
      
      {isExpanded && (
        <div className="ml-5 mt-1 border-l-2 border-gray-100/80 pl-2">
          {filteredMenus.map(menu => (
            <MenuItemRow
              key={menu.menu_id}
              menu={menu}
              isAdded={addedIds.has(menu.menu_id)}
              onDragStart={onDragStart}
              onDragEnd={onDragEnd}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function AppGroupItem({ 
  app, 
  addedIds, 
  onDragStart, 
  onDragEnd,
  searchKeyword
}: { 
  app: AppGroup;
  addedIds: Set<string>;
  onDragStart: (menuId: string) => void;
  onDragEnd: () => void;
  searchKeyword: string;
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const hasVisibleFeatures = useMemo(() => {
    if (!searchKeyword) return true;
    const keyword = searchKeyword.toLowerCase();
    return app.appName.toLowerCase().includes(keyword) || app.features.some(f => 
      f.featureName.toLowerCase().includes(keyword) ||
      f.menus.some(m => m.menu_name.toLowerCase().includes(keyword))
    );
  }, [app, searchKeyword]);

  if (!hasVisibleFeatures) return null;

  return (
    <div className="mb-4">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center gap-2 w-full px-3 py-2 hover:bg-slate-100/60 rounded-lg transition-colors bg-slate-50/80 border border-slate-100 group"
      >
        <ChevronRight className={`w-4 h-4 text-slate-400 transition-transform group-hover:text-slate-600 ${isExpanded ? 'rotate-90' : ''}`} />
        <AppWindow className="w-4 h-4 text-sky-500" />
        <span className="text-sm font-semibold text-slate-900">{app.appName}</span>
      </button>
      
      {isExpanded && (
        <div className="ml-1 mt-2 space-y-1">
          {app.features.map(group => (
            <FeatureGroupItem
              key={group.featureId}
              group={group}
              addedIds={addedIds}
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

export function MenuPool({
  systemMenus,
  menuTree,
  onDragStart,
  onDragEnd,
  title = '预设菜单池',
  description = '从预设菜单池拖拽菜单到右侧树中进行定制'
}: MenuPoolProps) {
  const [keyword, setKeyword] = useState('');
  
  const appGroups = useMemo(() => buildAppGroups(systemMenus), [systemMenus]);
  const addedIds = useMemo(() => collectAddedMenuIds(menuTree), [menuTree]);

  return (
    <div className="flex-1 flex flex-col min-h-0">
      <CardHeader className="border-b border-slate-200/80 pb-3 px-4 pt-4 z-10 bg-white">
        <div>
          <CardTitle className="text-base font-semibold text-slate-900 leading-none">{title}</CardTitle>
          <CardDescription className="text-xs text-slate-500 mt-1">
            {description}
          </CardDescription>
        </div>
      </CardHeader>

      <div className="flex-1 flex flex-col p-4 min-h-0 bg-white">
        <div className="relative mb-4">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="border-slate-200 bg-slate-50/80 pl-9 text-sm rounded-full shadow-sm"
            placeholder="搜索应用或功能..."
          />
        </div>

        <ScrollArea className="flex-1 min-h-0 -mx-2 px-2">
          <div className="pb-4">
            {appGroups.map(app => (
              <AppGroupItem
                key={app.appName}
                app={app}
                addedIds={addedIds}
                onDragStart={onDragStart}
                onDragEnd={onDragEnd}
                searchKeyword={keyword}
              />
            ))}
            
            {appGroups.length === 0 && (
              <div className="text-center py-10 text-slate-500">
                <Package className="w-10 h-10 mx-auto mb-3 text-slate-200" />
                <p className="text-sm font-medium">暂无可用功能</p>
                <p className="text-xs text-slate-400 mt-1">此产品可能未配置功能</p>
              </div>
            )}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
