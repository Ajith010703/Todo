import ItemList from "./ItemLIst";
import AddItems from "./AddItems";
import SearchBar from "./SearchBar";

export default function Hero({
  List,
  handleCheck,
  handleDelete,
  handleSubmit,
  newItem,
  setNewItem,
  search,
  setSearch,
}) {
  return (
    <main className="mt-0.5 bg-linear-to-r from-blue-400 via-purple-500 to-pink-500 animate-gradient min-h-screen flex items-center justify-center">
      <div
        className="w-full max-w-2xl mx-auto
         p-6 rounded-2xl shadow-lg 
        bg-white/10 backdrop-blur-lg border border-white/20 text-white"
      >
        <h1
          style={{ fontFamily: "'Great Vibes', cursive" }}
          className="text-center text-5xl font-outfit font-semibold mb-6 pt-3
          bg-clip-text text-transparent bg-linear-to-r from-white via-white/70 to-white/90 
          drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
        >
          Add List
        </h1>

        <div className="mb-5">
          <AddItems
            newItem={newItem}
            setNewItem={setNewItem}
            handleSubmit={handleSubmit}
          />
        </div>

        <div className="mb-5">
          <SearchBar search={search} setSearch={setSearch} />
        </div>

        {List.length ? (
          <ItemList
            List={List}
            handleCheck={handleCheck}
            handleDelete={handleDelete}
            search={search}
          />
        ) : (
          <p className="text-center text-xl text-gray-300 pt-10 font-semibold">
            You don’t have a list 😅
          </p>
        )}
      </div>
    </main>
  );
}
