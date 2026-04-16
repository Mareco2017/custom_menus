import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Copy, Edit, Edit2, Eye, Plus, Trash2, Settings, Search, ChevronDown,  } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { useMenuSchemes } from '../hooks/useMenuConfig';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../components/ui/dialog';
import { Input } from '../components/ui/input';
import { mockMenuDesignerRoles } from '../data/mockData';
import { Label } from '../components/ui/label';
import { Checkbox } from '../components/ui/checkbox';
import { Switch } from '../components/ui/switch';

export function MenuSchemeList() {
  const navigate = useNavigate();
  const { schemes, copyScheme, deleteScheme, createScheme, updateSchemeInfo } = useMenuSchemes();
  const [copyDialogOpen, setCopyDialogOpen] = useState(false);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [editInfoDialogOpen, setEditInfoDialogOpen] = useState(false);
  const [selectedSchemeId, setSelectedSchemeId] = useState<string | null>(null);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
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
      navigate(`/menu-config/${newId}?mode=edit`);
    }
  };

  return (
    <div className="absolute inset-0 flex flex-col bg-[#f0f2f5] overflow-auto p-[15px] gap-[15px]">
      {/* Top Search Area */}
      <div className="bg-white px-6 py-5 rounded-sm shadow-sm shrink-0">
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
      <div className="bg-white rounded-sm shadow-sm flex-1 flex flex-col min-h-0">
        <div className="px-6 py-4 flex gap-3">
          <Button 
            className="bg-[#52b992] hover:bg-[#43a17e] text-white h-9 px-5 rounded-md shadow-none font-normal" 
            onClick={handleCreateClick}
          >
            <Plus className="w-4 h-4 mr-1.5" />
            新增
          </Button>
          <Button 
            className="bg-[#52b992] hover:bg-[#43a17e] text-white h-9 px-5 rounded-md shadow-none font-normal disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={() => handleCopyClick(selectedIds[0])}
            disabled={selectedIds.length !== 1}
            title={selectedIds.length !== 1 ? "请勾选一条要复制的方案" : "复制方案"}
          >
            <Copy className="w-4 h-4 mr-1.5" />
            复制
          </Button>
        </div>

        <div className="px-6 pb-6 flex-1 overflow-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-[#f8f9fa] hover:bg-[#f8f9fa] border-none">
                <TableHead className="w-12 text-center rounded-l-md">
                  <Checkbox 
                    className="border-gray-300 data-[state=checked]:bg-[#52b992] data-[state=checked]:border-[#52b992]" 
                    checked={schemes.length > 0 && selectedIds.length === schemes.length}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        setSelectedIds(schemes.map(s => s.scheme_id));
                      } else {
                        setSelectedIds([]);
                      }
                    }}
                  />
                </TableHead>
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
                  <TableCell className="text-center py-5">
                    <Checkbox 
                      className="border-gray-300 data-[state=checked]:bg-[#52b992] data-[state=checked]:border-[#52b992]" 
                      checked={selectedIds.includes(scheme.scheme_id)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          setSelectedIds([...selectedIds, scheme.scheme_id]);
                        } else {
                          setSelectedIds(selectedIds.filter(id => id !== scheme.scheme_id));
                        }
                      }}
                    />
                  </TableCell>
                  <TableCell className="text-gray-600 text-[13px] py-5">{scheme.scheme_id.slice(0, 13)}</TableCell>
                  <TableCell className="text-gray-800 text-[13px] py-5 font-medium">
                    {scheme.scheme_name}
                  </TableCell>
                  <TableCell className="text-gray-600 text-[13px] py-5">
                    {scheme.roles && scheme.roles.length > 0
                      ? scheme.roles.map((r: string) => mockMenuDesignerRoles[r]?.role_name || r).join(', ')
                      : '-'}
                  </TableCell>
                  <TableCell className="text-gray-600 text-[13px] py-5">{scheme.priority}</TableCell>
                  <TableCell className="py-5">
                    <Switch checked={scheme.is_active} onCheckedChange={() => {}} className="data-[state=checked]:bg-[#52b992]" />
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
                        onClick={() => navigate(`/menu-config/${scheme.scheme_id}?mode=view`)} 
                      />
                      <Edit2 
                        className="w-[18px] h-[18px] text-[#ecaa46] cursor-pointer hover:opacity-80 transition-opacity" 
                        onClick={() => navigate(`/menu-config/${scheme.scheme_id}?mode=edit`)} 
                      />
                      <Settings 
                        className="w-[18px] h-[18px] text-gray-400 cursor-pointer hover:opacity-80 transition-opacity" 
                        onClick={() => handleEditInfoClick(scheme)} 
                      />
                      
                      <Trash2 
                        className="w-[18px] h-[18px] text-[#ef6360] cursor-pointer hover:opacity-80 transition-opacity" 
                        onClick={() => deleteScheme(scheme.scheme_id)} 
                      />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

            <Dialog open={copyDialogOpen} onOpenChange={setCopyDialogOpen}>
        <DialogContent className="sm:max-w-[720px] p-0 gap-0 bg-white">
          <DialogHeader className="px-6 py-4 border-b border-gray-100">
            <DialogTitle className="text-base font-normal text-gray-800">复制方案</DialogTitle>
          </DialogHeader>
          <div className="p-8">
            <div className="flex items-center mb-6">
              <div className="w-[120px] shrink-0 pr-4 flex items-center justify-end">
                <span className="text-[#ef6360] font-medium mr-[2px] mt-[3px]">*</span>
                <Label htmlFor="copy-name" className="text-gray-700 font-normal text-[14px]">新方案名称</Label>
              </div>
              <div className="flex-1">
                <Input
                  id="copy-name"
                  value={newSchemeName}
                  onChange={(e) => setNewSchemeName(e.target.value)}
                  placeholder="请输入新方案名称"
                  className="h-[38px] border-gray-200 focus-visible:ring-1 focus-visible:ring-[#52b992]"
                />
              </div>
            </div>
            <div className="flex items-center mb-6">
              <div className="w-[120px] shrink-0 pr-4 flex items-center justify-end">
                <Label htmlFor="copy-priority" className="text-gray-700 font-normal text-[14px]">优先级</Label>
              </div>
              <div className="flex-1">
                <Input
                  id="copy-priority"
                  type="number"
                  value={newPriority}
                  onChange={(e) => setNewPriority(e.target.value === '' ? '' : Number(e.target.value))}
                  placeholder="数字越小优先级越高 (如 1)"
                  className="h-[38px] border-gray-200 focus-visible:ring-1 focus-visible:ring-[#52b992]"
                />
              </div>
            </div>
            <div className="flex items-center mb-2">
              <div className="w-[120px] shrink-0 pr-4 flex items-center justify-end">
                <Label className="text-gray-700 font-normal text-[14px]">开放对象</Label>
              </div>
              <div className="flex-1 relative">
                <Input
                  placeholder="请选择开放对象"
                  className="h-[38px] pr-10 border-gray-200 focus-visible:ring-1 focus-visible:ring-[#52b992]"
                />
                <Search className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer" />
              </div>
            </div>
          </div>
          <div className="px-6 py-4 border-t border-gray-100 flex justify-end gap-3">
            <Button variant="outline" className="h-8 px-5 font-normal text-gray-600 border-gray-200 hover:bg-gray-50 hover:text-gray-700 rounded-sm" onClick={() => setCopyDialogOpen(false)}>取消</Button>
            <Button className="h-8 px-5 font-normal bg-[#52b992] hover:bg-[#43a17e] text-white shadow-none rounded-sm" onClick={handleConfirmCopy} disabled={!newSchemeName}>提交</Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
        <DialogContent className="sm:max-w-[720px] p-0 gap-0 bg-white">
          <DialogHeader className="px-6 py-4 border-b border-gray-100">
            <DialogTitle className="text-base font-normal text-gray-800">新增</DialogTitle>
          </DialogHeader>
          <div className="p-8">
            <div className="flex items-center mb-6">
              <div className="w-[120px] shrink-0 pr-4 flex items-center justify-end">
                <span className="text-[#ef6360] font-medium mr-[2px] mt-[3px]">*</span>
                <Label htmlFor="create-name" className="text-gray-700 font-normal text-[14px]">方案名称</Label>
              </div>
              <div className="flex-1">
                <Input
                  id="create-name"
                  value={newSchemeName}
                  onChange={(e) => setNewSchemeName(e.target.value)}
                  placeholder="请输入方案名称"
                  className="h-[38px] border-gray-200 focus-visible:ring-1 focus-visible:ring-[#52b992]"
                />
              </div>
            </div>
            <div className="flex items-center mb-6">
              <div className="w-[120px] shrink-0 pr-4 flex items-center justify-end">
                <Label htmlFor="create-priority" className="text-gray-700 font-normal text-[14px]">优先级</Label>
              </div>
              <div className="flex-1">
                <Input
                  id="create-priority"
                  type="number"
                  value={newPriority}
                  onChange={(e) => setNewPriority(e.target.value === '' ? '' : Number(e.target.value))}
                  placeholder="数字越小优先级越高 (如 1)"
                  className="h-[38px] border-gray-200 focus-visible:ring-1 focus-visible:ring-[#52b992]"
                />
              </div>
            </div>
            <div className="flex items-center mb-2">
              <div className="w-[120px] shrink-0 pr-4 flex items-center justify-end">
                <Label className="text-gray-700 font-normal text-[14px]">开放对象</Label>
              </div>
              <div className="flex-1 relative">
                <Input
                  placeholder="请选择开放对象"
                  className="h-[38px] pr-10 border-gray-200 focus-visible:ring-1 focus-visible:ring-[#52b992]"
                />
                <Search className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer" />
              </div>
            </div>
          </div>
          <div className="px-6 py-4 border-t border-gray-100 flex justify-end gap-3">
            <Button variant="outline" className="h-8 px-5 font-normal text-gray-600 border-gray-200 hover:bg-gray-50 hover:text-gray-700 rounded-sm" onClick={() => setCreateDialogOpen(false)}>取消</Button>
            <Button className="h-8 px-5 font-normal bg-[#52b992] hover:bg-[#43a17e] text-white shadow-none rounded-sm" onClick={handleConfirmCreate} disabled={!newSchemeName}>提交</Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={editInfoDialogOpen} onOpenChange={setEditInfoDialogOpen}>
        <DialogContent className="sm:max-w-[720px] p-0 gap-0 bg-white">
          <DialogHeader className="px-6 py-4 border-b border-gray-100">
            <DialogTitle className="text-base font-normal text-gray-800">编辑方案属性</DialogTitle>
          </DialogHeader>
          <div className="p-8">
            <div className="flex items-center mb-6">
              <div className="w-[120px] shrink-0 pr-4 flex items-center justify-end">
                <span className="text-[#ef6360] font-medium mr-[2px] mt-[3px]">*</span>
                <Label htmlFor="edit-name" className="text-gray-700 font-normal text-[14px]">方案名称</Label>
              </div>
              <div className="flex-1">
                <Input
                  id="edit-name"
                  value={newSchemeName}
                  onChange={(e) => setNewSchemeName(e.target.value)}
                  placeholder="请输入方案名称"
                  className="h-[38px] border-gray-200 focus-visible:ring-1 focus-visible:ring-[#52b992]"
                />
              </div>
            </div>
            <div className="flex items-center mb-6">
              <div className="w-[120px] shrink-0 pr-4 flex items-center justify-end">
                <Label htmlFor="edit-priority" className="text-gray-700 font-normal text-[14px]">优先级</Label>
              </div>
              <div className="flex-1">
                <Input
                  id="edit-priority"
                  type="number"
                  value={newPriority}
                  onChange={(e) => setNewPriority(e.target.value === '' ? '' : Number(e.target.value))}
                  placeholder="数字越小优先级越高 (如 1)"
                  className="h-[38px] border-gray-200 focus-visible:ring-1 focus-visible:ring-[#52b992]"
                />
              </div>
            </div>
            <div className="flex items-center mb-2">
              <div className="w-[120px] shrink-0 pr-4 flex items-center justify-end">
                <Label className="text-gray-700 font-normal text-[14px]">开放对象</Label>
              </div>
              <div className="flex-1 relative">
                <Input
                  placeholder="请选择开放对象"
                  className="h-[38px] pr-10 border-gray-200 focus-visible:ring-1 focus-visible:ring-[#52b992]"
                />
                <Search className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer" />
              </div>
            </div>
          </div>
          <div className="px-6 py-4 border-t border-gray-100 flex justify-end gap-3">
            <Button variant="outline" className="h-8 px-5 font-normal text-gray-600 border-gray-200 hover:bg-gray-50 hover:text-gray-700 rounded-sm" onClick={() => setEditInfoDialogOpen(false)}>取消</Button>
            <Button className="h-8 px-5 font-normal bg-[#52b992] hover:bg-[#43a17e] text-white shadow-none rounded-sm" onClick={handleConfirmEditInfo} disabled={!newSchemeName}>提交</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
