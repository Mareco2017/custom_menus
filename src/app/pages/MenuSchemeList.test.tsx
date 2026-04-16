import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router';

import { MenuSchemeList } from './MenuSchemeList';

describe('MenuSchemeList', () => {
  it('does not show platform preset fallback copy or render a default scheme row', () => {
    render(
      <MemoryRouter>
        <MenuSchemeList />
      </MemoryRouter>
    );

    expect(screen.queryByText('未命中任何方案时使用平台预设菜单')).not.toBeInTheDocument();
    expect(screen.queryByText('系统默认方案')).not.toBeInTheDocument();
    expect(screen.queryByText('兜底')).not.toBeInTheDocument();
  });
});
