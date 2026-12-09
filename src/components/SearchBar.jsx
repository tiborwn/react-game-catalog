function SearchBar({ onSearchChange }) {
  return (
    <div className="search-bar mb-4">
      <input
        type="text"
        className="form-control search-input"
        placeholder="Szukaj gry po tytule"
        onChange={onSearchChange}
      />
    </div>
  );
}

export default SearchBar;
