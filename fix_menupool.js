const fs = require('fs');
const file = 'src/app/components/MenuConfig/MenuPool.tsx';
let content = fs.readFileSync(file, 'utf8');

// replace buildFeatureGroups and related types
content = content.replace(
  /interface FeatureGroup \{[\s\S]*?\}\s*interface MenuPoolProps/m,
  `interface AppGroup {
  appName: string;
  features: FeatureGroup[];
}

interface FeatureGroup {
  featureId: string;
  featureName: string;
  menus: DesignerSystemMenu[];
}

interface MenuPoolProps`
);

content = content.replace(
  /function buildFeatureGroups\([\s\S]*?\}\s*function MenuItemRow/m,
  `function buildAppGroups(menus: DesignerSystemMenu[]): AppGroup[] {
  const appMap = new Map<string, Map<string, DesignerSystemMenu[]>>();
  const featureNames: Record<string, string> = {
    course_mgmt: '课程管理',
    exam_mgmt: '考试管理',
    homework_mgmt: '作业管理',
    signup_mgmt: '报名管理',
    training_plan: '培训计划',
    report_mgmt: '学习报表',
    student_mgmt: '学员管理'
  };

  menus.forEach(menu => {
    if (menu.menu_type === 'group' || !menu.feature_id) return;
    
    const appName = menu.application_name || '其他功能';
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
        course_mgmt: 1, exam_mgmt: 2, homework_mgmt: 3,
        signup_mgmt: 4, training_plan: 5, report_mgmt: 6, student_mgmt: 7
      };
      return (order[a.featureId] || 99) - (order[b.featureId] || 99);
    })
  })).sort((a, b) => a.appName.localeCompare(b.appName));
}

function MenuItemRow`
);

content = content.replace(
  /function FeatureGroupItem\([\s\S]*?\}\s*export function MenuPool/m,
  `function FeatureGroupItem({ 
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
  const [isExpanded, setIsExpanded] = useState(true);
  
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
    <div className="mb-2">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center gap-2 w-full px-2 py-1.5 hover:bg-gray-100 rounded-md transition-colors"
      >
        <ChevronRight className={\`w-3.5 h-3.5 text-gray-400 transition-transform \${isExpanded ? 'rotate-90' : ''}\`} />
        <Package className="w-3.5 h-3.5 text-blue-500" />
        <span className="text-xs font-medium text-gray-700">{group.featureName}</span>
        <Badge variant="outline" className="text-[10px] py-0 ml-auto h-4">
          {filteredMenus.length}
        </Badge>
      </button>
      
      {isExpanded && (
        <div className="ml-5 mt-1 space-y-0.5 border-l border-gray-100 pl-2">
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
  const [isExpanded, setIsExpanded] = useState(true);
  
  const hasVisibleFeatures = useMemo(() => {
    if (!searchKeyword) return true;
    const keyword = searchKeyword.toLowerCase();
    return app.features.some(f => 
      f.featureName.toLowerCase().includes(keyword) ||
      f.menus.some(m => m.menu_name.toLowerCase().includes(keyword))
    );
  }, [app, searchKeyword]);

  if (!hasVisibleFeatures) return null;

  return (
    <div className="mb-4">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center gap-2 w-full px-2 py-2 hover:bg-gray-100 rounded-md transition-colors bg-gray-50/50"
      >
        <ChevronRight className={\`w-4 h-4 text-gray-500 transition-transform \${isExpanded ? 'rotate-90' : ''}\`} />
        <span className="text-sm font-semibold text-gray-900">{app.appName}</span>
      </button>
      
      {isExpanded && (
        <div className="ml-2 mt-2 space-y-1">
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

export function MenuPool`
);

content = content.replace(
  /const featureGroups = useMemo\(\(\) => buildFeatureGroups\(systemMenus\), \[systemMenus\]\);/g,
  `const appGroups = useMemo(() => buildAppGroups(systemMenus), [systemMenus]);`
);

content = content.replace(
  /\{featureGroups\.map\(group => \([\s\S]*?\}\)\}/m,
  `{appGroups.map(app => (
              <AppGroupItem
                key={app.appName}
                app={app}
                addedIds={addedIds}
                onDragStart={onDragStart}
                onDragEnd={onDragEnd}
                searchKeyword={keyword}
              />
            ))}`
);

content = content.replace(
  /\{featureGroups\.length === 0 && \(/g,
  `{appGroups.length === 0 && (`
);

fs.writeFileSync(file, content);
console.log("MenuPool.tsx fixed");
