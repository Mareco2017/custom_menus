import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import type { MenuTreeNode } from '../../types/menu';
import { mockSystemMenus } from '../../data/mockData';

interface MenuEditDialogProps {
  open: boolean;
  node: MenuTreeNode;
  onSave: (updates: Partial<MenuTreeNode>) => void;
  onClose: () => void;
}

export function MenuEditDialog({ open, node, onSave, onClose }: MenuEditDialogProps) {
  const systemMenu = mockSystemMenus.find(m => m.menu_id === node.menu_id);
  
  const [nameCN, setNameCN] = useState(
    node.custom_name_i18n?.['zh-CN'] || systemMenu?.menu_name_i18n['zh-CN'] || ''
  );
  const [nameEN, setNameEN] = useState(
    node.custom_name_i18n?.['en-US'] || systemMenu?.menu_name_i18n['en-US'] || ''
  );
  const [icon, setIcon] = useState(
    node.custom_icon || systemMenu?.menu_icon || ''
  );
  const [path, setPath] = useState(
    node.custom_path || systemMenu?.menu_path || ''
  );

  const handleSave = () => {
    const updates: Partial<MenuTreeNode> = {
      custom_name_i18n: {
        'zh-CN': nameCN,
        'en-US': nameEN
      },
      custom_icon: icon,
      custom_path: path || null
    };

    onSave(updates);
  };

  const handleReset = () => {
    setNameCN(systemMenu?.menu_name_i18n['zh-CN'] || '');
    setNameEN(systemMenu?.menu_name_i18n['en-US'] || '');
    setIcon(systemMenu?.menu_icon || '');
    setPath(systemMenu?.menu_path || '');
  };

  return (
    <Dialog open={open} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>编辑菜单</DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="basic" className="mt-4">
          <TabsList>
            <TabsTrigger value="basic">基本信息</TabsTrigger>
            <TabsTrigger value="advanced">高级设置</TabsTrigger>
          </TabsList>

          <TabsContent value="basic" className="space-y-4 mt-4">
            {/* 中文名称 */}
            <div className="space-y-2">
              <Label htmlFor="name-cn">菜单名称（中文）*</Label>
              <Input
                id="name-cn"
                value={nameCN}
                onChange={(e) => setNameCN(e.target.value)}
                placeholder="请输入中文名称"
              />
              {systemMenu && (
                <p className="text-xs text-gray-500">
                  系统默认: {systemMenu.menu_name_i18n['zh-CN']}
                </p>
              )}
            </div>

            {/* 英文名称 */}
            <div className="space-y-2">
              <Label htmlFor="name-en">菜单名称（英文）</Label>
              <Input
                id="name-en"
                value={nameEN}
                onChange={(e) => setNameEN(e.target.value)}
                placeholder="Enter English name"
              />
              {systemMenu?.menu_name_i18n['en-US'] && (
                <p className="text-xs text-gray-500">
                  系统默认: {systemMenu.menu_name_i18n['en-US']}
                </p>
              )}
            </div>

            {/* 图标 */}
            <div className="space-y-2">
              <Label htmlFor="icon">图标名称</Label>
              <Input
                id="icon"
                value={icon}
                onChange={(e) => setIcon(e.target.value)}
                placeholder="例如: BookOpen, FileText"
              />
              <p className="text-xs text-gray-500">
                使用 Lucide React 图标名称，如 BookOpen, FileText, Users 等
              </p>
            </div>
          </TabsContent>

          <TabsContent value="advanced" className="space-y-4 mt-4">
            {/* 跳转路径 */}
            <div className="space-y-2">
              <Label htmlFor="path">跳转路径</Label>
              <Input
                id="path"
                value={path}
                onChange={(e) => setPath(e.target.value)}
                placeholder="/courses"
              />
              <p className="text-xs text-gray-500">
                留空表示这是一个分组菜单，不进行跳转
              </p>
            </div>

            {/* 系统信息 */}
            {systemMenu && (
              <div className="p-4 bg-gray-50 rounded-lg space-y-2">
                <h4 className="text-sm font-medium text-gray-900">系统信息</h4>
                <div className="text-xs text-gray-600 space-y-1">
                  <div>菜单ID: {systemMenu.menu_id}</div>
                  <div>菜单类型: {systemMenu.menu_type}</div>
                  {systemMenu.feature_id && (
                    <div>功能ID: {systemMenu.feature_id}</div>
                  )}
                  {systemMenu.required_permission && (
                    <div>所需权限: {systemMenu.required_permission}</div>
                  )}
                </div>
              </div>
            )}
          </TabsContent>
        </Tabs>

        <div className="flex justify-between items-center pt-4 border-t">
          <Button variant="outline" onClick={handleReset}>
            重置为默认
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" onClick={onClose}>
              取消
            </Button>
            <Button onClick={handleSave}>
              保存
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
