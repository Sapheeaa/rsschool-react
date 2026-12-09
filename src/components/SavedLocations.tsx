import { LocationCard } from './LocationCard';

export function SavedLocations() {
  return (
    <div className="saved-locations-container">
      <h3>Saved Locations</h3>
      <LocationCard />
      <LocationCard />
    </div>
  );
}
