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
        ok: true,
        json: () =>
          Promise.resolve({
            results: [{ latitude: 53.9, longitude: 27.5, name: 'Minsk', country: 'Belarus' }],
          }),
      } as Response)
      .mockResolvedValueOnce({
        ok: true,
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
      ok: true,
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

  it('сохраняет город в список и удаляет его', async () => {
    vi.mocked(fetch)
      .mockResolvedValueOnce({
        ok: true,
        json: () =>
          Promise.resolve({
            results: [
              { id: 123, latitude: 53.9, longitude: 27.5, name: 'Minsk', country: 'Belarus' },
            ],
          }),
      } as Response)
      .mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve({ current_weather: { temperature: 10, weathercode: 1 } }),
      } as Response);

    render(<App />);

    fireEvent.change(screen.getByPlaceholderText('Enter city'), { target: { value: 'Minsk' } });
    fireEvent.click(screen.getByRole('button', { name: /search/iu }));

    const saveBtn = await screen.findByRole('button', { name: /save location/iu });
    fireEvent.click(saveBtn);

    const removeBtn = screen.getByRole('button', { name: /remove/iu });
    expect(removeBtn).toBeInTheDocument();

    fireEvent.click(removeBtn);
    expect(screen.queryByRole('button', { name: /remove/iu })).not.toBeInTheDocument();
  });

  it('успешно обновляет погоду при нажатии на Refresh', async () => {
    vi.mocked(fetch)
      .mockResolvedValueOnce({
        ok: true,
        json: () =>
          Promise.resolve({
            results: [{ id: 1, latitude: 53.9, longitude: 27.5, name: 'Minsk', country: 'BY' }],
          }),
      } as Response)
      .mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve({ current_weather: { temperature: 10, weathercode: 1 } }),
      } as Response);

    render(<App />);

    fireEvent.change(screen.getByPlaceholderText('Enter city'), { target: { value: 'Minsk' } });
    fireEvent.click(screen.getByRole('button', { name: /search/iu }));

    const saveBtn = await screen.findByRole('button', { name: /save location/iu });
    fireEvent.click(saveBtn);

    vi.mocked(fetch).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ current_weather: { temperature: 20, weathercode: 1 } }),
    } as Response);

    const refreshBtn = screen.getByRole('button', { name: /refresh/iu });
    fireEvent.click(refreshBtn);

    expect(await screen.findByText(/Температура: 20/iu)).toBeInTheDocument();
  });
});
