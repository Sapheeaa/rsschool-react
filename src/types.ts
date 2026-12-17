export type Units = 'metric' | 'imperial';
export interface SearchBarProps {
  city: string;
  setCity: (city: string) => void;
  units: Units;
  setUnits: (units: Units) => void;
  onSearch: (city: string, units: Units) => void;
}

export interface WeatherData {
  id: number;
  cityName: string;
  latitude: number;
  longitude: number;
  temperature: number;
  weatherCode: number;
  units: Units;
}

export interface WeatherCardPrors {
  weather: WeatherData | null;
  isLoading: boolean;
  error: string | null;
  onSave: (weather: WeatherData) => void;
}

export type LocationStatus = 'idle' | 'loading' | 'success' | 'error';

export interface SavedLocation {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  status: LocationStatus;
  temperature: number | null;
  error: string | null;
}

export type SavedLocationAction =
  | { type: 'ADD_LOCATION'; payload: SavedLocation }
  | { type: 'REMOVE_LOCATION'; payload: { id: number } }
  | { type: 'UPDATE_LOCATION'; payload: { id: number } & Partial<SavedLocation> };

export interface SavedLocationsProps {
  locations: SavedLocation[];
  onRemove: (id: number) => void;
  onRefresh: (id: number) => void;
}

export interface LocationCardProps {
  location: SavedLocation;
  onRemove: (id: number) => void;
  onRefresh: (id: number) => void;
}

import type { ReactNode } from 'react';

export interface ErrorBoundaryProps {
  children: ReactNode;
}
export interface ErrorBoundaryState {
  hasError: boolean;
}
