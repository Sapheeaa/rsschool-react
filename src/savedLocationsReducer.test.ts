import { describe, it, expect } from 'vitest';
import { savedLocationsReducer } from './savedLocationsReducer';
import type { SavedLocation } from './types';

const mockLocation: SavedLocation = {
  id: 1,
  name: 'Minsk',
  latitude: 53.9,
  longitude: 27.5,
  units: 'metric',
  status: 'idle',
  temperature: null,
  error: null,
};

describe('savedLocationsReducer', () => {
  it('добавляет локацию в пустой список', () => {
    const newState = savedLocationsReducer([], {
      type: 'ADD_LOCATION',
      payload: mockLocation,
    });

    expect(newState).toHaveLength(1);
    expect(newState[0].name).toBe('Minsk');
  });

  it('удаляет локацию по id', () => {
    const state = [mockLocation];
    const newState = savedLocationsReducer(state, {
      type: 'REMOVE_LOCATION',
      payload: { id: 1 },
    });

    expect(newState).toHaveLength(0);
  });

  it('обновляет статус и температуру локации', () => {
    const state = [mockLocation];
    const newState = savedLocationsReducer(state, {
      type: 'UPDATE_LOCATION',
      payload: { id: 1, status: 'success', temperature: 15 },
    });

    expect(newState[0].status).toBe('success');
    expect(newState[0].temperature).toBe(15);
    expect(newState[0].name).toBe('Minsk');
  });
});
