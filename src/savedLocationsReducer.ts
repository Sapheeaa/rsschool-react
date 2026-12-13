import type { SavedLocation, SavedLocationAction } from './types';

export function savedLocationsReducer(
  state: SavedLocation[],
  action: SavedLocationAction,
): SavedLocation[] {
  switch (action.type) {
    case 'ADD_LOCATION':
      return [...state, action.payload];
    case 'REMOVE_LOCATION':
      return state.filter((loc) => loc.id !== action.payload.id);
    case 'UPDATE_LOCATION':
      return state.map((loc) =>
        loc.id === action.payload.id ? { ...loc, ...action.payload } : loc,
      );

    default:
      return state;
  }
}
