import { Trash2 } from "lucide-react";

export default function ItemList({ List, handleCheck, handleDelete, search }) {
  const filteredList = List.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <ul className="list-none pl-5 space-y-3">
      {filteredList.length ? (
        filteredList.map((item) => (
          <li key={item.id} className="font-bold text-xl flex items-center ">
            <input
              type="checkbox"
              checked={item.checked}
              className="w-4 h-4 accent-white/30 cursor-pointer mr-3"
              onChange={() => handleCheck(item.id)}
            />
            <div className="flex items-center gap-3 grow">
              <span
                onDoubleClick={() => handleCheck(item.id)}
                className={`cursor-pointer ${
                  item.checked ? "line-through text-white/50 " : "text-black"
                }`}
              >
                {item.name}
              </span>{" "}
              <button
                aria-label={`Delete ${item.name}`}
                onClick={() => handleDelete(item.id)}
              >
                <Trash2 className="text-black hover:text-red-500 w-5 h-5" />
              </button>
            </div>
          </li>
        ))
      ) : (
        <p className="text-center text-gray-500 italic">No items found</p>
      )}
    </ul>
  );
}
