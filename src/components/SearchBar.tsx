export function SearchBar() {
  return (
    <div className="search-bar-container">
      <h3>Search city</h3>
      <input type="text" placeholder="Enter city" />
      <select>
        <option>Degrees Celsius</option>
        <option>Degrees Fahrenheit</option>
      </select>
      <button>Search</button>
    </div>
  );
}
