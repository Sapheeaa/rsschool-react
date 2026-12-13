import { render, screen, fireEvent } from '@testing-library/react';
import { LocationCard } from './LocationCard';
import { describe, it, expect, vi } from 'vitest';

describe('LocationCard', () => {
  const mockLocation = {
    id: 1,
    name: 'Minsk',
    latitude: 0,
    longitude: 0,
    units: 'metric' as const,
    status: 'success' as const,
    temperature: 15,
    error: null,
  };

  it('отрисовывает температуру при статусе success', () => {
    render(<LocationCard location={mockLocation} onRemove={vi.fn()} onRefresh={vi.fn()} />);
    expect(screen.getByText('Minsk')).toBeInTheDocument();
    expect(screen.getByText('Температура: 15°')).toBeInTheDocument();
  });

  it('вызывает onRemove и onRefetch при клике на кнопки', () => {
    const onRemove = vi.fn();
    const onRefetch = vi.fn();
    render(<LocationCard location={mockLocation} onRemove={onRemove} onRefresh={onRefetch} />);

    fireEvent.click(screen.getByRole('button', { name: /remove/iu }));
    expect(onRemove).toHaveBeenCalledWith(1);

    fireEvent.click(screen.getByRole('button', { name: /refresh/iu }));
    expect(onRefetch).toHaveBeenCalledWith(1);
  });

  it('отрисовывает текст загрузки, когда статус loading', () => {
    render(
      <LocationCard
        location={{ ...mockLocation, status: 'loading' }}
        onRemove={vi.fn()}
        onRefresh={vi.fn()}
      />,
    );
    expect(screen.getByText('Обновление...')).toBeInTheDocument();
  });

  it('отрисовывает текст ошибки, когда статус error', () => {
    render(
      <LocationCard
        location={{ ...mockLocation, status: 'error', error: 'Сбой сети' }}
        onRemove={vi.fn()}
        onRefresh={vi.fn()}
      />,
    );
    expect(screen.getByText(/Ошибка: Сбой сети/iu)).toBeInTheDocument();
  });
});
