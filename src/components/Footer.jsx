export default function Footer({ length }) {
  return (
    <footer
      className="fixed bottom-0 left-0 w-full
      bg-black/20 backdrop-blur-lg border-t border-white/20
      text-white text-center py-3 shadow-lg z-50"
    >
      <p className="text-lg">
        {length === 0
          ? "No tasks today 🙌"
          : `${length} ${length === 1 ? "task" : "tasks"} in your list`}
      </p>
    </footer>
  );
}
