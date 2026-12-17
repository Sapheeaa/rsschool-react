import type { SearchBarProps, Units } from '../types';
import type { FormEvent } from 'react';
import './SearchBar.css';

export function SearchBar({ city, setCity, units, setUnits, onSearch }: SearchBarProps) {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearch(city, units);
  };

  return (
    <form className="search-bar-container" onSubmit={handleSubmit}>
      <h3>Search city</h3>
      <input
        className="search-bar-input"
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <select value={units} onChange={(e) => setUnits(e.target.value as Units)}>
        <option value="metric">Degrees Celsius</option>
        <option value="imperial">Degrees Fahrenheit</option>
      </select>
      <button type="submit">Search</button>
    </form>
  );
}
