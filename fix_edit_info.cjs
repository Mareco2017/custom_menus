const fs = require('fs');
let content = fs.readFileSync('src/app/pages/MenuSchemeList.tsx', 'utf8');

// Add editInfo dialog state
content = content.replace(
  `const [createDialogOpen, setCreateDialogOpen] = useState(false);`,
  `const [createDialogOpen, setCreateDialogOpen] = useState(false);\n  const [editInfoDialogOpen, setEditInfoDialogOpen] = useState(false);`
);

// Add handleEditInfoClick and handleConfirmEditInfo
content = content.replace(
  `const handleCreateClick = () => {`,
  `const handleEditInfoClick = (scheme: any) => {
    setSelectedSchemeId(scheme.scheme_id);
    setNewSchemeName(scheme.scheme_name);
    setNewRoles(scheme.roles || []);
    setNewPriority(scheme.priority);
    setEditInfoDialogOpen(true);
  };

  const handleConfirmEditInfo = () => {
    if (selectedSchemeId && newSchemeName) {
      updateSchemeInfo(selectedSchemeId, {
        scheme_name: newSchemeName,
        roles: newRoles,
        priority: newPriority === '' ? undefined : Number(newPriority)
      });
      setEditInfoDialogOpen(false);
    }
  };

  const handleCreateClick = () => {`
);

// Add the "设置" button to the table actions
content = content.replace(
  `<Button variant="ghost" size="sm" onClick={() => navigate(\`/menu-config/\${scheme.scheme_id}?mode=edit\`)}>
                        <Edit className="w-4 h-4 mr-1" />
                        编辑
                      </Button>`,
  `<Button variant="ghost" size="sm" onClick={() => handleEditInfoClick(scheme)}>
                        <Settings className="w-4 h-4 mr-1" />
                        设置
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => navigate(\`/menu-config/\${scheme.scheme_id}?mode=edit\`)}>
                        <Edit className="w-4 h-4 mr-1" />
                        编辑
                      </Button>`
);

// Import Settings icon
content = content.replace(
  `import { Copy, Edit, Eye, Plus, Trash2 } from 'lucide-react';`,
  `import { Copy, Edit, Eye, Plus, Trash2, Settings } from 'lucide-react';`
);

// And update the useMenuSchemes import
content = content.replace(
  `const { schemes, copyScheme, deleteScheme, createScheme } = useMenuSchemes();`,
  `const { schemes, copyScheme, deleteScheme, createScheme, updateSchemeInfo } = useMenuSchemes();`
);

// Add the Edit Info Dialog
const editDialog = `
        <Dialog open={editInfoDialogOpen} onOpenChange={setEditInfoDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>编辑方案属性</DialogTitle>
            </DialogHeader>
            <div className="py-4 max-h-[60vh] overflow-y-auto">
              <div>
                <Label htmlFor="edit-name">方案名称</Label>
                <Input
                  id="edit-name"
                  value={newSchemeName}
                  onChange={(e) => setNewSchemeName(e.target.value)}
                  placeholder="请输入方案名称"
                  className="mt-2"
                />
              </div>
              <div className="mt-4">
                <Label htmlFor="edit-priority">优先级</Label>
                <Input
                  id="edit-priority"
                  type="number"
                  value={newPriority}
                  onChange={(e) => setNewPriority(e.target.value === '' ? '' : Number(e.target.value))}
                  placeholder="数字越小优先级越高 (如 1)"
                  className="mt-2"
                />
              </div>
              <div className="mt-4">
                <Label>开放对象角色</Label>
                <div className="mt-2 space-y-2 border rounded-md p-3 max-h-40 overflow-y-auto">
                  {Object.entries(mockMenuDesignerRoles).map(([roleId, role]: [string, any]) => (
                    <div key={roleId} className="flex items-center space-x-2">
                      <Checkbox
                        id={\`edit-role-\${roleId}\`}
                        checked={newRoles.includes(roleId)}
                        onCheckedChange={(checked) => {
                          if (checked) setNewRoles([...newRoles, roleId]);
                          else setNewRoles(newRoles.filter((id) => id !== roleId));
                        }}
                      />
                      <Label htmlFor={\`edit-role-\${roleId}\`} className="font-normal">
                        {role.role_name}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setEditInfoDialogOpen(false)}>取消</Button>
              <Button onClick={handleConfirmEditInfo} disabled={!newSchemeName}>确认</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
`;

content = content.replace(
  `      </div>
    </div>
  );
}`,
  `${editDialog}      </div>
    </div>
  );
}`
);

fs.writeFileSync('src/app/pages/MenuSchemeList.tsx', content);

