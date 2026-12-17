import type { WeatherCardPrors } from '../types';
import './WeatherCard.css';

export function WeatherCard({ weather, isLoading, error, onSave }: WeatherCardPrors) {
  if (isLoading) {
    return <div className="weather-card">Загрузка погоды...</div>;
  }

  if (error) {
    return <div className="weather-card">Ошибка:{error}</div>;
  }

  if (!weather) {
    return <div className="weather-card">Введите город, чтобы увидеть погоду</div>;
  }

  return (
    <div className="weather-card">
      <h3>{weather.cityName}</h3>
      <p>
        {' '}
        Температура: {weather.temperature}° {weather.units === 'metric' ? 'C' : 'F'}
      </p>
      <p>Код погоды: {weather.weatherCode}</p>
      <button onClick={() => onSave(weather)}>Save Location</button>
    </div>
  );
}
