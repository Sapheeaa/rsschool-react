import { render, screen } from '@testing-library/react';
import { ErrorBoundary } from './ErrorBoundary';
import { describe, it, expect, vi } from 'vitest';

const ThrowError = () => {
  throw new Error('Test error');
};

describe('ErrorBoundary', () => {
  it('перехватывает ошибку и показывает запасной UI', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    render(
      <ErrorBoundary>
        <ThrowError />
      </ErrorBoundary>,
    );

    expect(screen.getByText('Что-то пошло не так...')).toBeInTheDocument();

    consoleSpy.mockRestore();
  });

  it('рендерит дочерние компоненты, если ошибки нет', () => {
    render(
      <ErrorBoundary>
        <div>Всё хорошо</div>
      </ErrorBoundary>,
    );
    expect(screen.getByText('Всё хорошо')).toBeInTheDocument();
  });
});
