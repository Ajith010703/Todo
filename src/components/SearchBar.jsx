export default function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search items..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="w-full p-2 mb-4 border border-gray-300 rounded-lg focus:outline-blue-500"
    />
  );
}
