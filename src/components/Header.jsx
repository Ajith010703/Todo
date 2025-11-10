export default function Header({ title, desc }) {
  return (
    <header className="p-6 text-white text-center bg-linear-to-r from-blue-400 via-purple-500 to-pink-500 animate-gradient">
      <h1 className="text-3xl font-extrabold">{title}</h1>
      <p
        style={{ fontFamily: "'Great Vibes', cursive" }}
        className="text-center text-xl font-outfit font-semibold pl-23
          bg-clip-text text-transparent bg-linear-to-r from-white via-white/70 to-white/90 
          drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
      >
        {desc}
      </p>
    </header>
  );
}
