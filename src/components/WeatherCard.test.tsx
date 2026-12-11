import { render, screen } from '@testing-library/react';
import { WeatherCard } from './WeatherCard';
import { describe, it, expect } from 'vitest';

describe('WeatherCard', () => {
  it('отображает текст загрузки, когда isLoading = true', () => {
    render(<WeatherCard weather={null} isLoading={true} error={null} />);
    expect(screen.getByText('Загрузка погоды...')).toBeInTheDocument();
  });

  it('отображает сообщение об ошибке, когда error не равен null', () => {
    render(<WeatherCard weather={null} isLoading={false} error="Город не найден" />);
    expect(screen.getByText(/Ошибка:Город не найден/u)).toBeInTheDocument();
  });

  it('отображает название города и температуру, когда есть данные', () => {
    const mockWeather = {
      cityName: 'Minsk',
      temperature: -1,
      weatherCode: 0,
      units: 'metric' as const,
    };

    render(<WeatherCard weather={mockWeather} isLoading={false} error={null} />);
    expect(screen.getByText('Minsk')).toBeInTheDocument();
    expect(screen.getByText(/-1/u)).toBeInTheDocument();
  });
});
