const fs = require('fs');
const file = 'src/app/components/MenuConfig/MenuPropertiesPanel.tsx';
let content = fs.readFileSync(file, 'utf8');

content = content.replace(
`  const sourceLabel = selectedSystemMenu ? '系统菜单' : '自定义菜单';
  const defaultName = selectedSystemMenu?.menu_name_i18n?.['zh-CN'];
  const displayName = resolveNodeName(selectedNode, selectedSystemMenu);
  const defaultIcon = selectedSystemMenu?.menu_icon ?? 'Folder';
  const currentIcon = selectedNode.custom_icon ?? defaultIcon;
  const currentPath = selectedNode.custom_path ?? selectedSystemMenu?.menu_path ?? '';`,
`  const sourceLabel = selectedSystemMenu ? '系统菜单' : '自定义菜单';
  const defaultName = selectedSystemMenu?.menu_name_i18n?.['zh-CN'] ?? '';
  const defaultNameEn = selectedSystemMenu?.menu_name_i18n?.['en-US'] ?? '';
  const displayName = resolveNodeName(selectedNode, selectedSystemMenu);
  const displayNameEn = selectedNode.custom_name_i18n?.['en-US'] ?? defaultNameEn;
  const defaultIcon = selectedSystemMenu?.menu_icon ?? 'Folder';
  const currentIcon = selectedNode.custom_icon ?? defaultIcon;
  const currentPath = selectedNode.custom_path ?? selectedSystemMenu?.menu_path ?? '';`
);

content = content.replace(
`                <ReadOnlyField label="菜单名称" value={displayName} />`,
`                <ReadOnlyField label="菜单名称 (简体中文)" value={displayName} />
                <ReadOnlyField label="菜单名称 (English)" value={displayNameEn || '-'} />`
);

content = content.replace(
`                  <div className="space-y-2.5">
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
                  </div>`,
`                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2.5">
                      <Label htmlFor="menu-name-zh">菜单名称 (简体中文)</Label>
                      <Input id="menu-name-zh"
                        value={displayName}
                        placeholder={defaultName}
                        className="bg-slate-50 border-slate-200 focus-visible:bg-white focus-visible:ring-sky-500/30 transition-all"
                        onChange={(event) => {
                          const nextName = event.target.value.trimStart();
                          const currentI18n = selectedNode.custom_name_i18n || {};
                          const enName = currentI18n['en-US'] ?? displayNameEn;
                          
                          onUpdate(selectedNode.menu_id, {
                            custom_name_i18n:
                              selectedSystemMenu && nextName === defaultName && enName === defaultNameEn
                                ? null
                                : { ...currentI18n, 'zh-CN': nextName, 'en-US': enName }
                          });
                        }}
                      />
                    </div>
                    <div className="space-y-2.5">
                      <Label htmlFor="menu-name-en">菜单名称 (English)</Label>
                      <Input id="menu-name-en"
                        value={displayNameEn}
                        placeholder={defaultNameEn}
                        className="bg-slate-50 border-slate-200 focus-visible:bg-white focus-visible:ring-sky-500/30 transition-all"
                        onChange={(event) => {
                          const nextName = event.target.value.trimStart();
                          const currentI18n = selectedNode.custom_name_i18n || {};
                          const zhName = currentI18n['zh-CN'] ?? displayName;
                          
                          onUpdate(selectedNode.menu_id, {
                            custom_name_i18n:
                              selectedSystemMenu && zhName === defaultName && nextName === defaultNameEn
                                ? null
                                : { ...currentI18n, 'zh-CN': zhName, 'en-US': nextName }
                          });
                        }}
                      />
                    </div>
                  </div>`
);

fs.writeFileSync(file, content);
console.log("Patch applied!");
