import { Clock, RotateCcw } from 'lucide-react';
import { Button } from '../ui/button';
import { mockConfigHistory } from '../../data/mockData';

interface ConfigHistoryProps {
  onRestore?: (historyId: string) => void;
}

export function ConfigHistory({ onRestore }: ConfigHistoryProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('zh-CN');
  };

  const getOperationText = (type: string) => {
    const map: Record<string, string> = {
      create: '创建配置',
      update: '更新配置',
      restore: '恢复默认',
      rollback: '回滚版本'
    };
    return map[type] || type;
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 max-w-4xl mx-auto">
      {/* 标题 */}
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">配置历史</h3>
        <p className="text-sm text-gray-500 mt-1">查看和恢复历史配置版本</p>
      </div>

      {/* 历史列表 */}
      <div className="divide-y divide-gray-200">
        {mockConfigHistory.map((history) => (
          <div key={history.history_id} className="p-6 hover:bg-gray-50 transition-colors">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Clock className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">
                      {getOperationText(history.operation_type)}
                    </div>
                    <div className="text-sm text-gray-500">
                      {formatDate(history.created_at)} · 操作人: {history.created_by}
                    </div>
                  </div>
                </div>

                <div className="ml-13 text-sm text-gray-600">
                  菜单项数量: {history.snapshot.children.length}
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  查看详情
                </Button>
                <Button variant="outline" size="sm" className="gap-2" onClick={() => onRestore && onRestore(history.history_id)}>
                  <RotateCcw className="w-4 h-4" />
                  回滚到此版本
                </Button>
              </div>
            </div>
          </div>
        ))}

        {mockConfigHistory.length === 0 && (
          <div className="p-12 text-center text-gray-400">
            <Clock className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p className="text-sm">暂无配置历史</p>
          </div>
        )}
      </div>

      {/* 分页（示例） */}
      {mockConfigHistory.length > 0 && (
        <div className="p-4 border-t border-gray-200 flex items-center justify-between">
          <div className="text-sm text-gray-500">
            显示 1-{mockConfigHistory.length} 条记录
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled>
              上一页
            </Button>
            <Button variant="outline" size="sm" disabled>
              下一页
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
