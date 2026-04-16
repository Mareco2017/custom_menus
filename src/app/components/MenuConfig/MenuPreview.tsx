import { useState } from 'react';
import { ChevronDown, ChevronRight, ShieldCheck } from 'lucide-react';

import { Badge } from '../ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { ScrollArea } from '../ui/scroll-area';
import type { RenderedMenuItem } from '../../types/menu';
import { getMenuIcon } from './menuIconMap';

interface MenuPreviewProps {
  menus: RenderedMenuItem[];
  roleLabel: string;
}

function PreviewNode({ node, level = 0 }: { node: RenderedMenuItem; level?: number }) {
  const [expanded, setExpanded] = useState(true);
  const hasChildren = node.children.length > 0;
  const Icon = getMenuIcon(node.icon);

  if (hasChildren) {
    return (
      <div className="space-y-1">
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          className="flex w-full items-center gap-2 rounded-2xl px-3 py-2 text-left transition-colors hover:bg-slate-100"
          style={{ paddingLeft: `${12 + level * 14}px` }}
        >
          {expanded ? <ChevronDown className="h-4 w-4 text-slate-400" /> : <ChevronRight className="h-4 w-4 text-slate-400" />}
          <Icon className="h-4 w-4 text-slate-500" />
          <span className="text-sm font-medium text-slate-700">{node.name}</span>
        </button>
        {expanded && (
          <div className="space-y-1">
            {node.children.map((child) => (
              <PreviewNode key={child.id} node={child} level={level + 1} />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className="flex items-center gap-2 rounded-2xl px-3 py-2 text-sm text-slate-600 transition-colors hover:bg-slate-100"
      style={{ paddingLeft: `${40 + level * 14}px` }}
    >
      <Icon className="h-4 w-4 text-slate-400" />
      <span>{node.name}</span>
    </div>
  );
}

export function MenuPreview({ menus, roleLabel }: MenuPreviewProps) {
  const visibleCount = menus.reduce((count, node) => {
    const collect = (item: RenderedMenuItem): number =>
      1 + item.children.reduce((sum, child) => sum + collect(child), 0);
    return count + collect(node);
  }, 0);

  return (
    <Card className="h-full border-slate-200/80 bg-white shadow-[0_24px_60px_rgba(15,23,42,0.08)]">
      <CardHeader className="border-b border-slate-200/80">
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle>用户菜单预览</CardTitle>
            <CardDescription>按所选角色模拟最终导航，验证“菜单配置 ∩ 权限”的实际结果。</CardDescription>
          </div>
          <Badge className="bg-slate-900 text-white hover:bg-slate-900">
            <ShieldCheck className="h-3 w-3" />
            {roleLabel}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="grid h-full min-h-0 gap-5 px-5 py-5 lg:grid-cols-[280px_minmax(0,1fr)]">
        <div className="rounded-[28px] border border-slate-200 bg-slate-50/80 p-3">
          <div className="rounded-[24px] border border-slate-200 bg-white p-2 shadow-sm">
            <div className="flex items-center justify-between px-3 py-3">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Navigation</p>
                <p className="mt-1 text-sm font-semibold text-slate-900">侧边栏模拟</p>
              </div>
              <Badge variant="outline" className="border-slate-200 bg-slate-50 text-slate-500">
                {visibleCount} 项
              </Badge>
            </div>
            <ScrollArea className="h-[420px] pr-2">
              <div className="space-y-1">
                {menus.length > 0 ? (
                  menus.map((node) => <PreviewNode key={node.id} node={node} />)
                ) : (
                  <div className="px-3 py-12 text-center">
                    <p className="text-sm font-medium text-slate-700">该角色当前没有可见菜单</p>
                    <p className="mt-2 text-xs leading-5 text-slate-500">
                      检查右侧菜单属性中的角色勾选，或确认该角色是否拥有对应功能权限。
                    </p>
                  </div>
                )}
              </div>
            </ScrollArea>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-[28px] border border-slate-200 bg-slate-50/70 p-5">
            <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Preview Logic</p>
            <h3 className="mt-3 text-lg font-semibold text-slate-900">为什么这个预览可信</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              预览会同时考虑菜单隐藏状态、角色可见范围以及功能权限要求，所以可以提前发现“菜单能看见但点进去没权限”的问题。
            </p>
          </div>
          <div className="rounded-[28px] border border-emerald-100 bg-emerald-50/90 p-5">
            <p className="text-xs uppercase tracking-[0.22em] text-emerald-500">What To Check</p>
            <h3 className="mt-3 text-lg font-semibold text-emerald-900">上线前确认</h3>
            <p className="mt-3 text-sm leading-6 text-emerald-800">
              切换管理员、老师、学员三个角色各看一遍，重点确认隐藏菜单、数据中心和系统升级新增功能是否符合预期。
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
