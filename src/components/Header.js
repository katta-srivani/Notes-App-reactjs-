function Header({ onAdd }) {
  return (
    <header className="flex items-center justify-between px-7 py-4 bg-gradient-to-r from-[#5f6bdc] to-[#7b4fd3] rounded-b-[20px]">
      <h1 className="text-2xl font-bold text-white">
        📝 Notes App
      </h1>

      <button
        onClick={onAdd}
        className="bg-white text-[#6b5cff] px-5 py-2.5 rounded-full font-semibold shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
      >
        + New Note
      </button>
    </header>
  );
}

export default Header;
