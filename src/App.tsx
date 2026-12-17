import { useState, useEffect, useReducer } from 'react';
import { savedLocationsReducer } from './savedLocationsReducer';
import { SearchBar } from './components/SearchBar';
import { WeatherCard } from './components/WeatherCard';
import { SavedLocations } from './components/SavedLocations';
import type { Units, WeatherData, SavedLocation } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import './App.css';

function ErrorTrigger(): null {
  throw new Error('Тестовая ошибка для ErrorBoundary');
}

// eslint-disable-next-line max-lines-per-function
export function App() {
  const [city, setCity] = useState('');
  const [units, setUnits] = useState<Units>('metric');

  const [searchQuery, setSearchQuery] = useState<{ city: string; units: Units } | null>(null);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [refreshId, setRefreshId] = useState<number | null>(null);
  const [initialLocations, setStoredLocations] = useLocalStorage<SavedLocation[]>(
    'saved_locations',
    [],
  );

  const [savedLocations, dispatch] = useReducer(savedLocationsReducer, initialLocations);
  const [shouldThrow, setShouldThrow] = useState(false);

  useEffect(() => {
    setStoredLocations(savedLocations);
  }, [savedLocations, setStoredLocations]);
  const handleSearch = (searchCity: string, searchUnits: Units) => {
    setSearchQuery({ city: searchCity, units: searchUnits });
  };

  const handleSave = (weatherToSave: WeatherData) => {
    const isAlreadySaved = savedLocations.some((loc) => loc.id === weatherToSave.id);
    if (isAlreadySaved) return;

    const newLocation: SavedLocation = {
      id: weatherToSave.id,
      name: weatherToSave.cityName,
      latitude: weatherToSave.latitude,
      longitude: weatherToSave.longitude,
      units: weatherToSave.units,
      status: 'success',
      temperature: weatherToSave.temperature,
      error: null,
    };

    dispatch({ type: 'ADD_LOCATION', payload: newLocation });
  };

  const handleRemove = (id: number) => {
    dispatch({ type: 'REMOVE_LOCATION', payload: { id } });
  };

  const handleRefresh = (id: number) => {
    setRefreshId(id);
  };

  useEffect(() => {
    if (!searchQuery) return;
    const controller = new AbortController();
    const fetchWeather = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const geoRes = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(searchQuery.city)}&count=1&language=en&format=json`,
          { signal: controller.signal },
        );
        if (!geoRes.ok) {
          throw new Error('Не удалось получить данные о городе');
        }

        const geoData = await geoRes.json();
        if (!geoData.results || geoData.results.length === 0) {
          throw new Error('Город не найден');
        }

        const { latitude, longitude, name, country } = geoData.results[0];
        const tempUnit = searchQuery.units === 'metric' ? 'celsius' : 'fahrenheit';

        const weatherRes = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&temperature_unit=${tempUnit}`,
          { signal: controller.signal },
        );

        if (!weatherRes.ok) {
          throw new Error('Не удалось получить данные о погоде');
        }

        const weatherData = await weatherRes.json();

        // 3. Сохраняем результат
        setWeather({
          id: geoData.results[0].id,
          cityName: `${name}, ${country}`,
          temperature: weatherData.current_weather.temperature,
          latitude,
          longitude,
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

  useEffect(() => {
    if (refreshId === null) return;

    const location = savedLocations.find((loc) => loc.id === refreshId);
    if (!location) {
      return;
    }

    const controller = new AbortController();

    const fetchRefresh = async () => {
      dispatch({
        type: 'UPDATE_LOCATION',
        payload: { id: refreshId, status: 'loading', error: null },
      });

      try {
        const tempUnit = location.units === 'metric' ? 'celsius' : 'fahrenheit';
        const weatherRes = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current_weather=true&temperature_unit=${tempUnit}`,
          { signal: controller.signal },
        );

        if (!weatherRes.ok) {
          throw new Error('Не удалось получить данные о погоде');
        }

        const weatherData = await weatherRes.json();

        dispatch({
          type: 'UPDATE_LOCATION',
          payload: {
            id: refreshId,
            status: 'success',
            temperature: weatherData.current_weather.temperature,
          },
        });
      } catch (err: unknown) {
        if (err instanceof Error && err.name !== 'AbortError') {
          dispatch({
            type: 'UPDATE_LOCATION',
            payload: { id: refreshId, status: 'error', error: 'Не удалось обновить погоду' },
          });
        }
      } finally {
        if (!controller.signal.aborted) {
          setRefreshId(null);
        }
      }
    };

    fetchRefresh();

    return () => {
      controller.abort();
    };
  }, [refreshId]);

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
      <WeatherCard weather={weather} isLoading={isLoading} error={error} onSave={handleSave} />
      <SavedLocations
        locations={savedLocations}
        onRemove={handleRemove}
        onRefresh={handleRefresh}
      />

      <button type="button" onClick={() => setShouldThrow(true)}>
        Тест ErrorBoundary
      </button>
      {shouldThrow && <ErrorTrigger />}
    </main>
  );
}

export default App;
