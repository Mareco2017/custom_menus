import { X } from 'lucide-react';
import { Link, useLocation } from 'react-router';
import { cn } from './ui/utils';

export interface Tab {
  id: string;
  name: string;
  path: string;
}

interface TabBarProps {
  tabs: Tab[];
  onCloseTab: (tabId: string) => void;
}

export function TabBar({ tabs, onCloseTab }: TabBarProps) {
  const location = useLocation();

  if (tabs.length === 0) {
    return null;
  }

  return (
    <div className="h-10 bg-white border-b border-gray-200 flex items-center px-4 gap-1 overflow-x-auto">
      {tabs.map((tab) => {
        const isActive = location.pathname === tab.path;
        
        return (
          <div
            key={tab.id}
            className={cn(
              "flex items-center gap-2 px-3 py-1.5 rounded-t text-sm transition-colors flex-shrink-0 group",
              isActive
                ? "bg-gray-50 text-blue-600"
                : "text-gray-600 hover:bg-gray-50"
            )}
          >
            <Link
              to={tab.path}
              className="hover:text-blue-600 transition-colors"
            >
              {tab.name}
            </Link>
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onCloseTab(tab.id);
              }}
              className={cn(
                "p-0.5 rounded transition-opacity hover:bg-gray-200",
                isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
              )}
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
