const fs = require('fs');

const path = 'src/app/components/MenuConfig/MenuPropertiesPanel.tsx';
let content = fs.readFileSync(path, 'utf8');

const useMemoStr = `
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
`;

content = content.replace(
  /  const systemMenuOptions = useMemo\(\(\) => \{[\s\S]*?\}, \[systemMenus\]\);/,
  useMemoStr.trim()
);

fs.writeFileSync(path, content, 'utf8');
