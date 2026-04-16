const fs = require('fs');

const path = 'src/app/components/MenuConfig/MenuPropertiesPanel.tsx';
let content = fs.readFileSync(path, 'utf8');

const useMemoStr = `
  const systemMenuOptions = useMemo(() => {
    if (!systemMenus) return [];
    
    const map = new Map(systemMenus.map(m => [m.menu_id, m]));
    
    const getFullName = (menuId) => {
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
      .map(m => ({
        id: m.menu_id,
        name: getFullName(m.menu_id),
        type: m.menu_type
      }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [systemMenus]);
`;

content = content.replace(
  '  const handleParentChange = (newParentId: string) => {',
  useMemoStr + '\n  const handleParentChange = (newParentId: string) => {'
);

fs.writeFileSync(path, content, 'utf8');
