export type Units = 'metric' | 'imperial';
export interface SearchBarProps {
  city: string;
  setCity: (city: string) => void;
  units: Units;
  setUnits: (units: Units) => void;
  onSearch: (city: string, units: Units) => void;
}

export interface WeatherData {
  cityName: string;
  temperature: number;
  weatherCode: number;
  units: Units;
}

export interface WeatherCardPrors {
  weather: WeatherData | null;
  isLoading: boolean;
  error: string | null;
}
