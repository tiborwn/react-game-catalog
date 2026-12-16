function SearchBar({ onSearchChange }) {
  return (
    <div className="search-bar">
      
      <input
        type="text"
        placeholder="Szukaj gry po tytule"
        onChange={onSearchChange}
      />
      
    </div>
  );
}

export default SearchBar;
