const fs = require('fs');

let content = fs.readFileSync('src/app/pages/MenuSchemeList.tsx', 'utf8');

// Replace the Dialogs section
const dialogsStart = content.indexOf('<Dialog open={copyDialogOpen}');
if (dialogsStart === -1) {
    console.error('Could not find dialogs start');
    process.exit(1);
}

const newDialogs = `      <Dialog open={copyDialogOpen} onOpenChange={setCopyDialogOpen}>
        <DialogContent className="sm:max-w-[720px] p-0 gap-0 bg-white">
          <DialogHeader className="px-6 py-4 border-b border-gray-100">
            <DialogTitle className="text-base font-normal text-gray-800">复制方案</DialogTitle>
          </DialogHeader>
          <div className="p-8">
            <div className="flex items-center mb-6">
              <div className="w-[120px] shrink-0 text-right pr-4">
                <span className="text-[#ef6360] mr-1">*</span>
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
              <div className="w-[120px] shrink-0 text-right pr-4">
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
              <div className="w-[120px] shrink-0 text-right pr-4">
                <Label className="text-gray-700 font-normal text-[14px]">开放对象角色</Label>
              </div>
              <div className="flex-1 relative">
                <Input
                  placeholder="请搜索开放对象角色"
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
              <div className="w-[120px] shrink-0 text-right pr-4">
                <span className="text-[#ef6360] mr-1">*</span>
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
              <div className="w-[120px] shrink-0 text-right pr-4">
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
              <div className="w-[120px] shrink-0 text-right pr-4">
                <Label className="text-gray-700 font-normal text-[14px]">开放对象角色</Label>
              </div>
              <div className="flex-1 relative">
                <Input
                  placeholder="请搜索开放对象角色"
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
              <div className="w-[120px] shrink-0 text-right pr-4">
                <span className="text-[#ef6360] mr-1">*</span>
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
              <div className="w-[120px] shrink-0 text-right pr-4">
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
              <div className="w-[120px] shrink-0 text-right pr-4">
                <Label className="text-gray-700 font-normal text-[14px]">开放对象角色</Label>
              </div>
              <div className="flex-1 relative">
                <Input
                  placeholder="请搜索开放对象角色"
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
`;

const updatedContent = content.substring(0, dialogsStart) + newDialogs;
fs.writeFileSync('src/app/pages/MenuSchemeList.tsx', updatedContent);
console.log('Dialogs updated.');
