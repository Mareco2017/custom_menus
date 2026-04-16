const fs = require('fs');

let content = fs.readFileSync('src/app/pages/MenuSchemeList.tsx', 'utf8');

// We need to add state for `newRoles` and `newPriority`.
content = content.replace(
  `const [newSchemeName, setNewSchemeName] = useState('');`,
  `const [newSchemeName, setNewSchemeName] = useState('');
  const [newRoles, setNewRoles] = useState<string[]>([]);
  const [newPriority, setNewPriority] = useState<number | ''>('');`
);

// We need to import Select, SelectContent, SelectItem, SelectTrigger, SelectValue
// and MultiSelect if they have one. Actually we don't know if they have MultiSelect, so we use checkboxes or simple inputs.
// The roles are available in mockMenuDesignerRoles. Let's map over them.

content = content.replace(
  `import { Label } from '../components/ui/label';`,
  `import { Label } from '../components/ui/label';
import { Checkbox } from '../components/ui/checkbox';`
);

// handleCopyClick
content = content.replace(
  `setNewSchemeName('');`,
  `setNewSchemeName('');\n    setNewRoles([]);\n    setNewPriority('');`
);

// handleCreateClick
content = content.replace(
  `const handleCreateClick = () => {`,
  `const handleCreateClick = () => {
    setNewRoles([]);
    setNewPriority('');`
);

// handleConfirmCopy
content = content.replace(
  `copyScheme(selectedSchemeId, newSchemeName);`,
  `copyScheme(selectedSchemeId, newSchemeName, newRoles.length ? newRoles : undefined, newPriority === '' ? undefined : Number(newPriority));`
);

// handleConfirmCreate
content = content.replace(
  `createScheme(newSchemeName);`,
  `createScheme(newSchemeName, newRoles, newPriority === '' ? undefined : Number(newPriority));`
);

const formFields = `
            <div className="mt-4">
              <Label htmlFor="create-priority">优先级</Label>
              <Input
                id="create-priority"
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
                {Object.values(mockMenuDesignerRoles).map((role: any) => (
                  <div key={role.role_id} className="flex items-center space-x-2">
                    <Checkbox
                      id={\`role-\${role.role_id}\`}
                      checked={newRoles.includes(role.role_id)}
                      onCheckedChange={(checked) => {
                        if (checked) setNewRoles([...newRoles, role.role_id]);
                        else setNewRoles(newRoles.filter((id) => id !== role.role_id));
                      }}
                    />
                    <Label htmlFor={\`role-\${role.role_id}\`} className="font-normal">
                      {role.role_name}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
`;

content = content.replace(
  `<div className="py-4">
              <Label htmlFor="create-name">方案名称</Label>
              <Input
                id="create-name"
                value={newSchemeName}
                onChange={(e) => setNewSchemeName(e.target.value)}
                placeholder="请输入方案名称"
                className="mt-2"
              />
            </div>`,
  `<div className="py-4 max-h-[60vh] overflow-y-auto">
              <div>
                <Label htmlFor="create-name">方案名称</Label>
                <Input
                  id="create-name"
                  value={newSchemeName}
                  onChange={(e) => setNewSchemeName(e.target.value)}
                  placeholder="请输入方案名称"
                  className="mt-2"
                />
              </div>${formFields}</div>`
);

content = content.replace(
  `<div className="py-4">
              <Label htmlFor="copy-name">新方案名称</Label>
              <Input
                id="copy-name"
                value={newSchemeName}
                onChange={(e) => setNewSchemeName(e.target.value)}
                placeholder="请输入新方案名称"
                className="mt-2"
              />
            </div>`,
  `<div className="py-4 max-h-[60vh] overflow-y-auto">
              <div>
                <Label htmlFor="copy-name">新方案名称</Label>
                <Input
                  id="copy-name"
                  value={newSchemeName}
                  onChange={(e) => setNewSchemeName(e.target.value)}
                  placeholder="请输入新方案名称"
                  className="mt-2"
                />
              </div>${formFields.replace(/create-priority/g, 'copy-priority')}</div>`
);

fs.writeFileSync('src/app/pages/MenuSchemeList.tsx', content);

