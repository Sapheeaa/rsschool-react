import { render, screen, fireEvent } from '@testing-library/react';
import { SearchBar } from './SearchBar';
import { describe, it, expect, vi } from 'vitest';

describe('SearchBar', () => {
  it('вызывает onSearch с введенным городом при отправке формы', () => {
    const handleSearchMock = vi.fn();

    render(
      <SearchBar
        city=""
        setCity={() => {}}
        units="metric"
        setUnits={() => {}}
        onSearch={handleSearchMock}
      />,
    );

    const input = screen.getByPlaceholderText('Enter city');
    fireEvent.change(input, { target: { value: 'Paris' } });

    const button = screen.getByRole('button', { name: /search/iu });
    fireEvent.click(button);

    expect(handleSearchMock).toHaveBeenCalled();
  });

  it('вызывает onSearch при нажатии на кнопку Search', () => {
    const onSearchMock = vi.fn();

    render(
      <SearchBar
        city="Minsk"
        setCity={() => {}}
        units="metric"
        setUnits={() => {}}
        onSearch={onSearchMock}
      />,
    );

    const button = screen.getByRole('button', { name: /search/iu });
    fireEvent.click(button);

    expect(onSearchMock).toHaveBeenCalledWith('Minsk', 'metric');
  });

  it('отправляет форму при нажатии на кнопку', () => {
    const onSearch = vi.fn();
    render(
      <SearchBar
        city="Minsk"
        setCity={() => {}}
        units="metric"
        setUnits={() => {}}
        onSearch={onSearch}
      />,
    );

    const form = screen.getByRole('button', { name: /search/iu }).closest('form');
    if (form) fireEvent.submit(form);

    expect(onSearch).toHaveBeenCalledWith('Minsk', 'metric');
  });
});
