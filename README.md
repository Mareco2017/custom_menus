# 管理后台自定义菜单系统

一个功能完整的企业级管理后台系统，支持自定义菜单配置、权限管理和多语言。

## 🎯 核心功能

### 1. 菜单配置中心
- **可视化菜单编辑器** - 拖拽调整菜单顺序和层级
- **菜单池管理** - 从可用菜单池快速添加菜单
- **实时预览** - 查看菜单在侧边栏的实际效果
- **多语言支持** - 中英文菜单名称配置
- **自定义属性** - 修改名称、图标、跳转路径

### 2. 菜单功能
- ✅ 增加/删除菜单项
- ✅ 拖拽排序（同级和跨层级）
- ✅ 显示/隐藏控制
- ✅ 创建分组菜单
- ✅ 编辑菜单属性
- ✅ 恢复默认配置
- ✅ 配置历史记录

### 3. 权限控制
- **三层权限体系**
  - 产品购买（租户级）- 决定可用功能池
  - 自定义菜单（管理员级）- 决定菜单结构
  - 功能权限（用户/角色级）- 决定访问权限

### 4. 菜单渲染
- 基于用户权限动态渲染
- 系统级菜单强制显示
- 自定义属性优先于系统默认

## 📁 项目结构

```
src/app/
├── components/
│   ├── MainLayout.tsx          # 主布局（侧边栏+内容区）
│   ├── MenuConfig/             # 菜单配置组件
│   │   ├── MenuTreeEditor.tsx  # 菜单树编辑器
│   │   ├── MenuTreeItem.tsx    # 菜单树项
│   │   ├── MenuPool.tsx        # 可用菜单池
│   │   ├── MenuPreview.tsx     # 实时预览
│   │   ├── MenuEditDialog.tsx  # 编辑对话框
│   │   └── ConfigHistory.tsx   # 配置历史
│   └── ui/                     # UI组件库
├── pages/
│   ├── Dashboard.tsx           # 首页
│   ├── MenuConfig.tsx          # 菜单配置页
│   ├── Courses.tsx             # 课程管理
│   ├── Exams.tsx               # 考试管理
│   └── ...                     # 其他业务页面
├── hooks/
│   ├── useMenuConfig.ts        # 菜单配置逻辑
│   └── useMenuRenderer.ts      # 菜单渲染逻辑
├── types/
│   ├── menu.ts                 # 菜单类型定义
│   └── permission.ts           # 权限类型定义
├── data/
│   └── mockData.ts             # Mock数据
└── routes.tsx                  # 路由配置
```

## 🚀 快速开始

### 1. 访问系统
打开浏览器，系统会自动显示管理后台首页

### 2. 配置菜单
1. 点击侧边栏 "系统设置 → 菜单配置"
2. 从左侧"可用菜单池"选择菜单
3. 拖拽调整菜单顺序
4. 点击编辑按钮修改名称和属性
5. 右侧实时预览效果
6. 点击"保存配置"

### 3. 查看效果
保存后，新的菜单结构会立即生效，在侧边栏中显示

## 🌐 演示部署

当前项目适合按纯前端静态站点部署，默认推荐 `GitHub + Vercel`。这种方式不需要自购服务器，适合把演示链接直接发给其他人查看。

### 推荐方案：GitHub + Vercel

#### 1. 本地构建确认

先在项目根目录执行：

```bash
pnpm install
pnpm build
```

构建成功后会生成 `dist/` 目录，这就是部署到 Vercel 的静态产物。

#### 2. 上传到 GitHub

1. 在 GitHub 新建一个仓库
2. 把当前项目推送到该仓库
3. 后续只要继续推送代码，Vercel 就可以自动重新部署

#### 3. 在 Vercel 创建项目

1. 登录 Vercel
2. 点击 `Add New Project`
3. 导入刚才的 GitHub 仓库
4. 如果 Vercel 没有自动识别配置，手动填写：

```text
Install Command: pnpm install
Build Command: pnpm build
Output Directory: dist
```

5. 点击部署，等待生成 `*.vercel.app` 链接

#### 4. 前端路由刷新说明

项目使用的是 React Router 的 `createBrowserRouter`。为了避免刷新 `/menu-config`、`/platform/menu-management` 这类页面时出现 404，仓库根目录已经添加了 `vercel.json`，会把所有路由回退到 `index.html`。

#### 5. 上线后建议验证

部署完成后，建议至少检查以下地址：

1. `/`
2. `/menu-config`
3. `/platform/menu-management`

以上页面都应能直接打开，并且浏览器刷新后不会出现 404。

### 演示版本说明

- 当前版本按演示用途部署，不依赖后端服务
- 页面数据主要来自本地 mock 数据
- 刷新页面后，演示数据可能恢复到初始状态
- 不包含生产环境的登录、数据库持久化和多人协作能力

## 💡 核心概念

### 三层菜单体系

```
全量菜单池（平台层）
    ↓ 租户购买产品
租户可用菜单池
    ↓ 管理员配置
租户菜单树（实际显示）
```

### 菜单类型
- **功能菜单** - 跳转到系统内部页面
- **外部链接** - 打开外部URL
- **分组菜单** - 仅用于组织层级，不跳转

### 权限判断逻辑

```
菜单可见性 = 
  已购买功能 
  AND 管理员未隐藏 
  AND 用户有权限
  OR 系统级菜单（强制显示）
```

## 🎨 技术栈

- **框架**: React 18 + TypeScript
- **路由**: React Router 7 (Data Mode)
- **UI组件**: Radix UI + Tailwind CSS
- **拖拽**: @dnd-kit
- **状态管理**: React Hooks
- **图标**: Lucide React
- **通知**: Sonner

## 📊 数据模型

### 系统菜单表
```typescript
interface SystemMenu {
  menu_id: string;
  feature_id?: string;
  menu_name_i18n: I18nText;
  menu_type: 'function' | 'link' | 'group';
  menu_icon: string;
  is_system: boolean;
  required_permission?: string;
}
```

### 租户菜单配置
```typescript
interface TenantMenuConfig {
  tenant_id: string;
  menu_tree: {
    children: MenuTreeNode[];
  };
}

interface MenuTreeNode {
  menu_id: string;
  custom_name_i18n?: I18nText;
  custom_icon?: string;
  is_visible: boolean;
  sort_order: number;
  children: MenuTreeNode[];
}
```

## 🔧 主要功能说明

### 1. 拖拽排序
- 使用 @dnd-kit 实现
- 支持同级菜单排序
- 最多支持4级菜单结构

### 2. 菜单编辑
- 双语言名称配置（中文/英文）
- 自定义图标（Lucide React）
- 自定义跳转路径
- 重置为系统默认

### 3. 权限过滤
- 菜单渲染时自动过滤无权限项
- 系统级菜单不受权限限制
- 隐藏的菜单不显示，但有权限仍可通过URL访问

### 4. 配置历史
- 每次保存自动创建历史记录
- 支持查看历史版本
- 支持回滚到指定版本

## 📝 使用示例

### 创建分组菜单
1. 点击"创建分组"按钮
2. 输入分组名称（如"学习中心"）
3. 拖拽其他菜单到分组下
4. 保存配置

### 自定义菜单名称
1. 点击菜单项的"编辑"按钮
2. 修改中文/英文名称
3. 修改图标（如 BookOpen, FileText）
4. 点击"保存"

### 恢复默认配置
1. 点击顶部"恢复默认"按钮
2. 确认操作
3. 系统自动重置为初始配置

## 🎯 下一步计划

- [ ] 实现后端API对接
- [ ] 添加菜单模板功能
- [ ] 增强拖拽体验（跨层级拖拽）
- [ ] 添加菜单使用统计
- [ ] 支持更多语言
- [ ] 移动端适配

## 📄 License

MIT
