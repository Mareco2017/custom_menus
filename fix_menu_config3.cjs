const fs = require('fs');
let file = 'src/app/pages/MenuConfig.tsx';
let content = fs.readFileSync(file, 'utf8');

const replacement = `
          {/* 右侧：菜单属性面板 */}
          <div className="flex-1 min-w-0 bg-white flex flex-col min-h-0">
            <MenuPropertiesPanel
              isReadOnly={!isEditMode}
              systemMenus={systemMenus} menuTree={menuTree} selectedNode={selectedNode} onMove={moveMenu}
              selectedSystemMenu={selectedSystemMenu}
              roleOptions={roleOptions}
              pageOptions={pageOptions}
              onUpdate={updateMenuItem}
            />
          </div>
`;

content = content.replace(/\{\/\* 右侧：菜单属性面板[\s\S]*?<\/p>\n              <\/div>\n            <\/div>\n          \)\}/, replacement.trim());

fs.writeFileSync(file, content);
console.log('Fixed MenuConfig part 3');
