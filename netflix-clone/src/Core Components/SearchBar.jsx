function SearchBar({ setQuery }) {
  return (
    <input
      placeholder="Search..."
      onChange={(e) => setQuery(e.target.value)}
    />
  );
}
export default SearchBar;