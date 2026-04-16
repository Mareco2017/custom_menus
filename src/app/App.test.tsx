import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

describe('App routes', () => {
  it('renders the management platform menu management page on direct navigation', async () => {
    window.history.pushState({}, '', '/platform/menu-management');

    const { default: App } = await import('./App');

    render(<App />);

    expect(
      await screen.findByRole('heading', { name: '菜单管理' })
    ).toBeInTheDocument();
  });
});
