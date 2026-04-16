import { Search, Maximize2, MessageSquare, Bell, ChevronDown } from 'lucide-react';
import { cn } from './ui/utils';

export function TopBar() {
  return (
    <header className="h-14 bg-[#F2F5F9] flex items-center justify-between px-4 gap-4">
      {/* 左侧：Logo和品牌 */}
      <div className="flex items-center gap-4 flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center text-white text-xs font-bold">
            EXE
          </div>
          <span className="text-sm font-medium text-gray-900">职行力</span>
        </div>
      </div>

      {/* 右侧：搜索框和功能图标 */}
      <div className="flex items-center gap-3 flex-shrink-0">
        {/* 搜索框 */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="搜索"
            className="w-64 h-9 pl-9 pr-3 bg-white border border-gray-200 rounded text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* 全屏 */}
        <button className="p-2 hover:bg-gray-200 rounded transition-colors">
          <Maximize2 className="w-4 h-4 text-gray-600" />
        </button>

        {/* 消息 */}
        <button className="p-2 hover:bg-gray-200 rounded transition-colors">
          <MessageSquare className="w-4 h-4 text-gray-600" />
        </button>

        {/* 通知（带红点） */}
        <button className="p-2 hover:bg-gray-200 rounded transition-colors relative">
          <Bell className="w-4 h-4 text-gray-600" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
        </button>

        <div className="h-4 w-px bg-gray-300" />

        {/* 用户信息 */}
        <button className="flex items-center gap-2 hover:bg-gray-200 rounded px-2 py-1.5 transition-colors">
          <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-medium">
            EA
          </div>
          <span className="text-sm text-gray-900">Exe Admin</span>
          <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
        </button>
      </div>
    </header>
  );
}