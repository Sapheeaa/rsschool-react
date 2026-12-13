import type { SavedLocationsProps } from '../types';
import { LocationCard } from './LocationCard';
import './SavedLocations.css';

export function SavedLocations({ locations, onRemove, onRefresh }: SavedLocationsProps) {
  if (locations.length === 0) {
    return <div className="saved-locations-container">Нет сохраненных городов</div>;
  }

  return (
    <div className="saved-locations-container">
      <h3>Saved Locations</h3>
      {locations.map((loc) => (
        <LocationCard key={loc.id} location={loc} onRemove={onRemove} onRefresh={onRefresh} />
      ))}
    </div>
  );
}
