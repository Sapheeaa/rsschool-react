export type Units = 'metric' | 'imperial';
export interface SearchBarProps {
  city: string;
  setCity: (city: string) => void;
  units: Units;
  setUnits: (units: Units) => void;
  onSearch: (city: string, units: Units) => void;
}
