import type { LocationCardProps } from '../types';
import './LocationCard.css';

export function LocationCard({ location, onRemove, onRefresh }: LocationCardProps) {
  let weatherContent: React.ReactNode;

  if (location.status === 'loading') {
    weatherContent = <p>Обновление...</p>;
  } else if (location.status === 'error') {
    weatherContent = <p>Ошибка: {location.error}</p>;
  } else if (location.status === 'success' && location.temperature !== null) {
    weatherContent = <p>Температура: {location.temperature}°</p>;
  } else {
    weatherContent = <p>Статус: {location.status}</p>;
  }

  return (
    <div className="location-card-container">
      <h3>{location.name}</h3>
      {weatherContent}
      <div className="buttons-group">
        <button onClick={() => onRemove(location.id)}>Remove</button>
        <button onClick={() => onRefresh(location.id)}>Refresh</button>
      </div>
    </div>
  );
}
