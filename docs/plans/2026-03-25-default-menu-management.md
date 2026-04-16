# 默认菜单管理 Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** 将管理平台的“菜单管理”页面调整为“默认菜单管理”，同步更新入口名称、左侧可用菜单区文案与宽度，以及中间默认菜单编排区的默认文案与拖拽提示。

**Architecture:** 这次改动集中在管理平台菜单管理页的组合层和两个子组件。页面组合层负责三栏布局和主标题，左侧菜单池组件负责文案与状态标签，中间树编辑器负责标题、副标题和空态拖拽提示；导航入口名称来自模拟菜单数据，也需要一起更新。

**Tech Stack:** React 18, React Router 7, Vitest, Testing Library, Tailwind CSS

---

### Task 1: 更新页面与入口命名

**Files:**
- Modify: `src/app/pages/MenuManagement.tsx`
- Modify: `src/app/data/mockData.ts`
- Test: `src/app/pages/MenuManagement.test.tsx`

**Step 1: Write the failing test**

在页面测试中把主标题断言从“菜单管理”改为“默认菜单管理”，并补充左侧与中间区域的新标题断言。

**Step 2: Run test to verify it fails**

Run: `pnpm test src/app/pages/MenuManagement.test.tsx`
Expected: FAIL，因为当前页面仍渲染旧标题“菜单管理”“预设菜单池”“默认展示”。

**Step 3: Write minimal implementation**

把页面头部标题、副标题改为：
- 标题：`默认菜单管理`
- 副标题：`管理默认的菜单与展示`

同时把平台全局配置下的入口菜单名称改为：
- 中文：`默认菜单管理`
- 英文：`Default Menu Management`

**Step 4: Run test to verify it passes**

Run: `pnpm test src/app/pages/MenuManagement.test.tsx`
Expected: PASS

### Task 2: 更新左侧菜单池名称与宽度

**Files:**
- Modify: `src/app/pages/MenuManagement.tsx`
- Modify: `src/app/components/MenuConfig/PresetMenuPool.tsx`
- Test: `src/app/pages/MenuManagement.test.tsx`

**Step 1: Write the failing test**

在页面测试中断言左侧区域显示“可用菜单”和“可配置的菜单池”。

**Step 2: Run test to verify it fails**

Run: `pnpm test src/app/pages/MenuManagement.test.tsx`
Expected: FAIL，因为当前仍显示“预设菜单池”。

**Step 3: Write minimal implementation**

在左侧组件内把标题与说明改为：
- 标题：`可用菜单`
- 副标题：`可配置的菜单池`

同时将左栏宽度从当前固定值缩小约三分之一，保持整体三栏布局稳定。

**Step 4: Run test to verify it passes**

Run: `pnpm test src/app/pages/MenuManagement.test.tsx`
Expected: PASS

### Task 3: 更新中间默认菜单区文案与空态提示

**Files:**
- Modify: `src/app/pages/MenuManagement.tsx`
- Modify: `src/app/components/MenuConfig/MenuTreeEditor.tsx`
- Test: `src/app/pages/MenuManagement.test.tsx`
- Test: `src/app/components/MenuConfig/MenuTreeEditor.test.tsx`

**Step 1: Write the failing test**

把中间区域标题断言改为“默认菜单”，并在树编辑器空态测试中断言新的空态提示文案。

**Step 2: Run test to verify it fails**

Run: `pnpm test src/app/pages/MenuManagement.test.tsx src/app/components/MenuConfig/MenuTreeEditor.test.tsx`
Expected: FAIL，因为当前仍显示“默认展示”和旧空态提示。

**Step 3: Write minimal implementation**

在页面组合层把中间区改为：
- 标题：`默认菜单`
- 副标题：`设计默认的菜单`
- 空态提示：强调支持从“可用菜单”拖拽并编排层级和顺序

若树本身已有拖拽说明，保持逻辑不变，只替换为符合新文案的描述。

**Step 4: Run test to verify it passes**

Run: `pnpm test src/app/pages/MenuManagement.test.tsx src/app/components/MenuConfig/MenuTreeEditor.test.tsx`
Expected: PASS

### Task 4: 做回归验证

**Files:**
- Test: `src/app/pages/MenuManagement.test.tsx`
- Test: `src/app/components/MenuConfig/MenuTreeEditor.test.tsx`

**Step 1: Run focused regression**

Run: `pnpm test src/app/pages/MenuManagement.test.tsx src/app/components/MenuConfig/MenuTreeEditor.test.tsx`
Expected: 所有相关测试通过

**Step 2: Run broader regression if needed**

Run: `pnpm test`
Expected: 若本地时间允许则做全量；若只做聚焦测试，需要在交付说明里注明范围
