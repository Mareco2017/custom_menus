const fs = require('fs');

const path = 'src/app/components/MenuConfig/MenuPropertiesPanel.tsx';
let content = fs.readFileSync(path, 'utf8');

content = content.replace(
  /!isDescendantNode\(systemMenus,\s*menuTree,\s*selectedNode\.menu_id,\s*loc\.node\.menu_id\)/g,
  '!isDescendantNode(menuTree, selectedNode.menu_id, loc.node.menu_id)'
);

fs.writeFileSync(path, content, 'utf8');
