export default function AddItems({ newItem, setNewItem, handleSubmit }) {
  return (
    <form className="mb-5 flex gap-3" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Add some list item"
        className="grow p-3 rounded-lg border border-gray-300 focus:outline-blue-500 text-lg"
        value={newItem}
        onChange={(e) => setNewItem(e.target.value)}
        aria-label="New item to add"
      />
      <button
        type="submit"
        className="px-9 py-2 bg-white/10 backdrop-blur-lg border border-white/20 text-white rounded-2xl shadow-lg hover:bg-white/30"
      >
        Add
      </button>
    </form>
  );
}
