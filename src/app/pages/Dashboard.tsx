import { BookOpen, FileText, Users, TrendingUp } from 'lucide-react';

export function Dashboard() {
  const stats = [
    { label: '课程总数', value: '128', icon: BookOpen, color: 'bg-blue-500' },
    { label: '考试总数', value: '64', icon: FileText, color: 'bg-green-500' },
    { label: '学员总数', value: '2,458', icon: Users, color: 'bg-purple-500' },
    { label: '完成率', value: '87%', icon: TrendingUp, color: 'bg-orange-500' }
  ];

  return (
    <div className="h-full bg-gray-50">
      {/* 页面头部 */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <h1 className="text-2xl font-semibold text-gray-900">首页</h1>
        <p className="text-sm text-gray-500 mt-1">欢迎回来，这是您的管理后台</p>
      </div>

      {/* 主要内容 */}
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-4">快速开始</h2>
          <div className="space-y-3">
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
              <h3 className="font-medium text-blue-900 mb-1">自定义菜单</h3>
              <p className="text-sm text-blue-700">
                前往"系统设置 → 菜单配置"页面，自定义您的菜单结构
              </p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg border border-green-100">
              <h3 className="font-medium text-green-900 mb-1">权限管理</h3>
              <p className="text-sm text-green-700">
                在"系统设置 → 权限管理"页面配置角色权限
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}