/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
import { useState } from 'react';
import { SearchBar } from './components/SearchBar';
import { WeatherCard } from './components/WeatherCard';
import { SavedLocations } from './components/SavedLocations';
import type { Units } from './types';

export function App() {
  const [city, setCity] = useState('');
  const [units, setUnits] = useState<Units>('metric');

  const handleSearch = (searchCity: string, searchUnits: Units) => {
    console.log(`Поиск запущен для:`, searchCity, `с единицами:`, searchUnits);
  };
  return (
    <main>
      <h1>Weather Dashboard</h1>
      <SearchBar
        city={city}
        setCity={setCity}
        units={units}
        setUnits={setUnits}
        onSearch={handleSearch}
      />
      <WeatherCard />
      <SavedLocations />
    </main>
  );
}

export default App;
