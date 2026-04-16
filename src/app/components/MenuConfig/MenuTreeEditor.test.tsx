import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { MenuTreeEditor } from './MenuTreeEditor';

describe('MenuTreeEditor', () => {
  it('does not render an empty-state title when the menu tree is empty', () => {
    render(
      <MenuTreeEditor
        isReadOnly={false}
        menuTree={{ children: [] }}
        selectedMenuId={null}
        systemMenus={[]}
        dragPayload={null}
        activeDropTarget={null}
        onSelect={vi.fn()}
        onAddGroup={vi.fn()}
        onDropToTree={vi.fn()}
        onDeleteDrop={vi.fn()}
        onRemoveMenu={vi.fn()}
        onToggleVisible={vi.fn()}
        onTreeDragStart={vi.fn()}
        onDragEnd={vi.fn()}
        onDropTargetChange={vi.fn()}
        canDropAt={() => false}
      />
    );

    expect(screen.queryByRole('heading', { name: '建立导航骨架' })).not.toBeInTheDocument();
    expect(screen.getByText('新建菜单，或直接从左侧功能拖入此处。')).toBeInTheDocument();
  });
});
