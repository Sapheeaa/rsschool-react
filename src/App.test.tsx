import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { App } from './App';
import { describe, it, expect, vi, beforeEach } from 'vitest';

globalThis.fetch = vi.fn();
describe('App', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('успешно ищет город и показывает погоду', async () => {
    vi.mocked(fetch)
      .mockResolvedValueOnce({
        json: () =>
          Promise.resolve({
            results: [{ latitude: 53.9, longitude: 27.5, name: 'Minsk', country: 'Belarus' }],
          }),
      } as Response)
      .mockResolvedValueOnce({
        json: () =>
          Promise.resolve({
            current_weather: { temperature: 10, weathercode: 1 },
          }),
      } as Response);

    render(<App />);

    const input = screen.getByPlaceholderText('Enter city');
    fireEvent.change(input, { target: { value: 'Minsk' } });

    const button = screen.getByRole('button', { name: /search/iu });
    fireEvent.click(button);

    await waitFor(() => {
      expect(screen.getByText('Minsk, Belarus')).toBeInTheDocument();
      expect(screen.getByText(/Температура: 10/u)).toBeInTheDocument();
    });
  });

  it('показывает ошибку, если город не найден', async () => {
    vi.mocked(fetch).mockResolvedValueOnce({
      json: () => Promise.resolve({ results: [] }),
    } as Response);

    render(<App />);

    const input = screen.getByPlaceholderText('Enter city');
    fireEvent.change(input, { target: { value: 'InvalidCity' } });

    const button = screen.getByRole('button', { name: /search/iu });
    fireEvent.click(button);

    await waitFor(() => {
      expect(screen.getByText(/Город не найден/u)).toBeInTheDocument();
    });
  });
});
