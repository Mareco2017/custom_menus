const fs = require('fs');

const code = `import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Copy, Edit, Edit2, Eye, Plus, Trash2, Settings, Search, ChevronDown, Upload, Download } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { useMenuSchemes } from '../hooks/useMenuConfig';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../components/ui/dialog';
import { Input } from '../components/ui/input';
import { mockMenuDesignerRoles } from '../data/mockData';
import { Label } from '../components/ui/label';
import { Checkbox } from '../components/ui/checkbox';

export function MenuSchemeList() {
  const navigate = useNavigate();
  const { schemes, copyScheme, deleteScheme, createScheme, updateSchemeInfo } = useMenuSchemes();
  const [copyDialogOpen, setCopyDialogOpen] = useState(false);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [editInfoDialogOpen, setEditInfoDialogOpen] = useState(false);
  const [selectedSchemeId, setSelectedSchemeId] = useState<string | null>(null);
  const [newSchemeName, setNewSchemeName] = useState('');
  const [newRoles, setNewRoles] = useState<string[]>([]);
  const [newPriority, setNewPriority] = useState<number | ''>('');

  const handleCopyClick = (id: string) => {
    setSelectedSchemeId(id);
    setNewSchemeName('');
    setNewRoles([]);
    setNewPriority('');
    setCopyDialogOpen(true);
  };

  const handleConfirmCopy = () => {
    if (selectedSchemeId && newSchemeName) {
      copyScheme(selectedSchemeId, newSchemeName, newRoles.length ? newRoles : undefined, newPriority === '' ? undefined : Number(newPriority));
      setCopyDialogOpen(false);
    }
  };

  const handleEditInfoClick = (scheme: any) => {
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

  const handleCreateClick = () => {
    setNewRoles([]);
    setNewPriority('');
    setNewSchemeName('');
    setCreateDialogOpen(true);
  };

  const handleConfirmCreate = () => {
    if (newSchemeName) {
      const newId = createScheme(newSchemeName, newRoles, newPriority === '' ? undefined : Number(newPriority));
      setCreateDialogOpen(false);
      navigate(\`/menu-config/\${newId}?mode=edit\`);
    }
  };

  return (
    <div className="absolute inset-0 flex flex-col bg-[#f0f2f5] overflow-auto">
      {/* Top Search Area */}
      <div className="bg-white px-6 py-5">
        <div className="flex items-baseline gap-3 mb-4">
          <h1 className="text-xl font-bold text-gray-800 tracking-wide">自定义菜单方案</h1>
          <span className="text-sm text-gray-400">管理企业的自定义菜单配置</span>
        </div>
        <div className="flex items-center gap-6">
          <div className="relative w-[320px]">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <Input 
              placeholder="请输入查询条件" 
              className="pl-9 h-9 border-gray-200 text-sm focus-visible:ring-1 focus-visible:ring-[#52b992]" 
            />
          </div>
          <div className="flex items-center gap-1 cursor-pointer text-gray-600 text-sm hover:text-gray-900 transition-colors">
            <span>筛选</span>
            <ChevronDown className="w-4 h-4" />
          </div>
          <div className="flex items-center gap-1 cursor-pointer text-gray-600 text-sm hover:text-gray-900 transition-colors">
            <span>全部</span>
            <Plus className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Main List Area */}
      <div className="mt-4 bg-white mx-0 sm:mx-0 flex-1 flex flex-col min-h-0">
        <div className="px-6 py-4 flex gap-3">
          <Button 
            className="bg-[#52b992] hover:bg-[#43a17e] text-white h-9 px-5 rounded-md shadow-none font-normal" 
            onClick={handleCreateClick}
          >
            <Plus className="w-4 h-4 mr-1.5" />
            新增
          </Button>
          <Button 
            className="bg-[#52b992] hover:bg-[#43a17e] text-white h-9 px-5 rounded-md shadow-none font-normal"
          >
            <Upload className="w-4 h-4 mr-1.5" />
            导入
          </Button>
          <Button 
            className="bg-[#52b992] hover:bg-[#43a17e] text-white h-9 px-5 rounded-md shadow-none font-normal"
          >
            <Download className="w-4 h-4 mr-1.5" />
            导出
          </Button>
        </div>

        <div className="px-6 pb-6 flex-1 overflow-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-[#f8f9fa] hover:bg-[#f8f9fa] border-none">
                <TableHead className="w-12 text-center rounded-l-md"><Checkbox className="border-gray-300 data-[state=checked]:bg-[#52b992] data-[state=checked]:border-[#52b992]" /></TableHead>
                <TableHead className="text-gray-500 font-normal py-4">编号</TableHead>
                <TableHead className="text-gray-500 font-normal py-4">方案名称</TableHead>
                <TableHead className="text-gray-500 font-normal py-4">关联角色</TableHead>
                <TableHead className="text-gray-500 font-normal py-4">优先级</TableHead>
                <TableHead className="text-gray-500 font-normal py-4">状态</TableHead>
                <TableHead className="text-gray-500 font-normal py-4">创建人</TableHead>
                <TableHead className="text-gray-500 font-normal py-4">创建时间</TableHead>
                <TableHead className="text-gray-500 font-normal py-4">修改人</TableHead>
                <TableHead className="text-gray-500 font-normal py-4">更新时间</TableHead>
                <TableHead className="text-gray-500 font-normal py-4 text-center rounded-r-md">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[...schemes].sort((a, b) => a.priority - b.priority).map((scheme) => (
                <TableRow key={scheme.scheme_id} className="border-b border-gray-100 hover:bg-gray-50/50">
                  <TableCell className="text-center py-5"><Checkbox className="border-gray-300 data-[state=checked]:bg-[#52b992] data-[state=checked]:border-[#52b992]" /></TableCell>
                  <TableCell className="text-gray-600 text-[13px] py-5">{scheme.scheme_id.slice(0, 13)}</TableCell>
                  <TableCell className="text-gray-800 text-[13px] py-5 font-medium">
                    {scheme.scheme_name}
                    {scheme.is_default && (
                      <span className="ml-2 px-2 py-[2px] text-[11px] bg-gray-100 text-gray-500 rounded font-normal">
                        兜底
                      </span>
                    )}
                  </TableCell>
                  <TableCell className="text-gray-600 text-[13px] py-5">
                    {scheme.roles && scheme.roles.length > 0
                      ? scheme.roles.map((r: string) => mockMenuDesignerRoles[r]?.role_name || r).join(', ')
                      : '-'}
                  </TableCell>
                  <TableCell className="text-gray-600 text-[13px] py-5">{scheme.priority}</TableCell>
                  <TableCell className="py-5">
                     <span className={\`text-[13px] \${scheme.is_active ? 'text-gray-600' : 'text-gray-400'}\`}>
                      {scheme.is_active ? '启用' : '禁用'}
                    </span>
                  </TableCell>
                  <TableCell className="text-gray-600 text-[13px] py-5">系统管理员</TableCell>
                  <TableCell className="text-gray-500 text-[13px] py-5">
                    {new Date(scheme.updated_at).toISOString().split('T')[0]}
                  </TableCell>
                  <TableCell className="text-gray-600 text-[13px] py-5">系统管理员</TableCell>
                  <TableCell className="text-gray-500 text-[13px] py-5">
                    {new Date(scheme.updated_at).toISOString().split('T')[0]}
                  </TableCell>
                  <TableCell className="text-center py-5">
                    <div className="flex items-center justify-center gap-[18px]">
                      <Eye 
                        className="w-[18px] h-[18px] text-[#52b992] cursor-pointer hover:opacity-80 transition-opacity" 
                        onClick={() => navigate(\`/menu-config/\${scheme.scheme_id}?mode=view\`)} 
                      />
                      <Edit2 
                        className="w-[18px] h-[18px] text-[#ecaa46] cursor-pointer hover:opacity-80 transition-opacity" 
                        onClick={() => navigate(\`/menu-config/\${scheme.scheme_id}?mode=edit\`)} 
                      />
                      <Settings 
                        className="w-[18px] h-[18px] text-gray-400 cursor-pointer hover:opacity-80 transition-opacity" 
                        onClick={() => handleEditInfoClick(scheme)} 
                      />
                      <Copy 
                        className="w-[18px] h-[18px] text-gray-400 cursor-pointer hover:opacity-80 transition-opacity" 
                        onClick={() => handleCopyClick(scheme.scheme_id)} 
                      />
                      {!scheme.is_default ? (
                         <Trash2 
                           className="w-[18px] h-[18px] text-[#ef6360] cursor-pointer hover:opacity-80 transition-opacity" 
                           onClick={() => deleteScheme(scheme.scheme_id)} 
                         />
                      ) : (
                         <div className="w-[18px] h-[18px]"></div>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      <Dialog open={copyDialogOpen} onOpenChange={setCopyDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>复制方案</DialogTitle>
          </DialogHeader>
          <div className="py-4 max-h-[60vh] overflow-y-auto">
            <div>
              <Label htmlFor="copy-name">新方案名称</Label>
              <Input
                id="copy-name"
                value={newSchemeName}
                onChange={(e) => setNewSchemeName(e.target.value)}
                placeholder="请输入新方案名称"
                className="mt-2"
              />
            </div>
            <div className="mt-4">
              <Label htmlFor="copy-priority">优先级</Label>
              <Input
                id="copy-priority"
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
                      id={\`role-\${roleId}\`}
                      checked={newRoles.includes(roleId)}
                      onCheckedChange={(checked) => {
                        if (checked) setNewRoles([...newRoles, roleId]);
                        else setNewRoles(newRoles.filter((id) => id !== roleId));
                      }}
                    />
                    <Label htmlFor={\`role-\${roleId}\`} className="font-normal">
                      {role.role_name}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCopyDialogOpen(false)}>取消</Button>
            <Button className="bg-[#52b992] hover:bg-[#43a17e]" onClick={handleConfirmCopy} disabled={!newSchemeName}>确认</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>新建方案</DialogTitle>
          </DialogHeader>
          <div className="py-4 max-h-[60vh] overflow-y-auto">
            <div>
              <Label htmlFor="create-name">方案名称</Label>
              <Input
                id="create-name"
                value={newSchemeName}
                onChange={(e) => setNewSchemeName(e.target.value)}
                placeholder="请输入方案名称"
                className="mt-2"
              />
            </div>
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
                {Object.entries(mockMenuDesignerRoles).map(([roleId, role]: [string, any]) => (
                  <div key={roleId} className="flex items-center space-x-2">
                    <Checkbox
                      id={\`create-role-\${roleId}\`}
                      checked={newRoles.includes(roleId)}
                      onCheckedChange={(checked) => {
                        if (checked) setNewRoles([...newRoles, roleId]);
                        else setNewRoles(newRoles.filter((id) => id !== roleId));
                      }}
                    />
                    <Label htmlFor={\`create-role-\${roleId}\`} className="font-normal">
                      {role.role_name}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCreateDialogOpen(false)}>取消</Button>
            <Button className="bg-[#52b992] hover:bg-[#43a17e]" onClick={handleConfirmCreate} disabled={!newSchemeName}>确认</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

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
            <Button className="bg-[#52b992] hover:bg-[#43a17e]" onClick={handleConfirmEditInfo} disabled={!newSchemeName}>确认</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
`;

fs.writeFileSync('src/app/pages/MenuSchemeList.tsx', code);
