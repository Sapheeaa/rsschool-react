import { useState, useEffect } from 'react';
import { SearchBar } from './components/SearchBar';
import { WeatherCard } from './components/WeatherCard';
import { SavedLocations } from './components/SavedLocations';
import type { Units, WeatherData } from './types';

// eslint-disable-next-line max-lines-per-function
export function App() {
  const [city, setCity] = useState('');
  const [units, setUnits] = useState<Units>('metric');

  const [searchQuery, setSearchQuery] = useState<{ city: string; units: Units } | null>(null);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = (searchCity: string, searchUnits: Units) => {
    setSearchQuery({ city: searchCity, units: searchUnits });
  };

  useEffect(() => {
    if (!searchQuery) return;
    const controller = new AbortController();
    const fetchWeather = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const geoRes = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${searchQuery.city}&count=1&language=en&format=json`,
          { signal: controller.signal },
        );
        const geoData = await geoRes.json();
        if (!geoData.results || geoData.result.length === 0) {
          throw new Error('Город не найден');
        }

        const { latitude, longitude, name, country } = geoData.results[0];
        const tempUnit = searchQuery.units === 'metric' ? 'celsius' : 'fahrenheit';

        const weatherRes = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&temperature_unit=${tempUnit}`,
          { signal: controller.signal },
        );
        const weatherData = await weatherRes.json();

        // 3. Сохраняем результат
        setWeather({
          cityName: `${name}, ${country}`,
          temperature: weatherData.current_weather.temperature,
          weatherCode: weatherData.current_weather.weathercode,
          units: searchQuery.units,
        });
      } catch (err: unknown) {
        if (err instanceof Error && err.name !== 'AbortError') {
          setError(err.message || 'Ошибка при загрузке погоды');
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    fetchWeather();

    return () => {
      controller.abort();
    };
  }, [searchQuery]);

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

      <WeatherCard weather={weather} isLoading={isLoading} error={error} />

      <SavedLocations />
    </main>
  );
}

export default App;
