import { renderHook, act } from '@testing-library/react';
import { useLocalStorage } from './useLocalStorage';
import { describe, it, expect, beforeEach } from 'vitest';

describe('useLocalStorage', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('возвращает начальное значение, если в localStorage пусто', () => {
    const { result } = renderHook(() => useLocalStorage('test_key', 'default'));
    expect(result.current[0]).toBe('default');
  });

  it('сохраняет значение в localStorage и обновляет состояние', () => {
    const { result } = renderHook(() => useLocalStorage('test_key', 'default'));

    act(() => {
      result.current[1]('new_value');
    });

    expect(result.current[0]).toBe('new_value');
    expect(window.localStorage.getItem('test_key')).toBe(JSON.stringify('new_value'));
  });

  it('читает существующее значение из localStorage при инициализации', () => {
    window.localStorage.setItem('test_key', JSON.stringify('saved_value'));

    const { result } = renderHook(() => useLocalStorage('test_key', 'default'));

    expect(result.current[0]).toBe('saved_value');
  });

  it('поддерживает передачу функции для обновления (как в useState)', () => {
    const { result } = renderHook(() => useLocalStorage('test_key', { count: 1 }));

    act(() => {
      result.current[1]((prev) => ({ count: prev.count + 1 }));
    });

    expect(result.current[0]).toEqual({ count: 2 });

    const stored = window.localStorage.getItem('test_key');
    expect(stored ? JSON.parse(stored) : null).toEqual({ count: 2 });
  });
  it('возвращает начальное значение, если в localStorage лежит битый JSON', () => {
    window.localStorage.setItem('test_key', 'сломанная строка');

    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    const { result } = renderHook(() => useLocalStorage('test_key', 'default'));

    expect(result.current[0]).toBe('default');

    consoleSpy.mockRestore();
  });
});
