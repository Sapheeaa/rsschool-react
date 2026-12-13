import { render, screen } from '@testing-library/react';
import { SavedLocations } from './SavedLocations';
import { describe, it, expect, vi } from 'vitest';

describe('SavedLocations', () => {
  const mockLocations = [
    {
      id: 1,
      name: 'Minsk',
      latitude: 0,
      longitude: 0,
      units: 'metric' as const,
      status: 'success' as const,
      temperature: 15,
      error: null,
    },
  ];

  it('показывает сообщение, если список пуст', () => {
    render(<SavedLocations locations={[]} onRemove={vi.fn()} onRefresh={vi.fn()} />);
    expect(screen.getByText(/Нет сохраненных городов/u)).toBeInTheDocument();
  });

  it('отрисовывает карточки городов', () => {
    render(<SavedLocations locations={mockLocations} onRemove={vi.fn()} onRefresh={vi.fn()} />);
    expect(screen.getByText('Minsk')).toBeInTheDocument();
  });
});
