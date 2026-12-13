import { render, screen } from '@testing-library/react';
import { WeatherCard } from './WeatherCard';
import { describe, it, expect, vi } from 'vitest';

describe('WeatherCard', () => {
  it('отображает текст загрузки, когда isLoading = true', () => {
    render(<WeatherCard weather={null} isLoading={true} error={null} onSave={vi.fn()} />);
    expect(screen.getByText('Загрузка погоды...')).toBeInTheDocument();
  });

  it('отображает текст ошибки, когда есть error', () => {
    render(
      <WeatherCard weather={null} isLoading={false} error="Город не найден" onSave={vi.fn()} />,
    );
    expect(screen.getByText(/Ошибка: Город не найден/iu)).toBeInTheDocument();
  });

  it('отображает название города и температуру, когда есть данные', () => {
    const mockWeather = {
      id: 1,
      cityName: 'Minsk',
      latitude: 0,
      longitude: 0,
      temperature: 15,
      weatherCode: 0,
      units: 'metric' as const,
    };

    render(<WeatherCard weather={mockWeather} isLoading={false} error={null} onSave={vi.fn()} />);

    expect(screen.getByText('Minsk')).toBeInTheDocument();
    expect(screen.getByText(/Температура: 15/iu)).toBeInTheDocument();
  });
});
