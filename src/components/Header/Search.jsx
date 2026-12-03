import { useNavigate } from "react-router";
// Иконку импортируем под другим именем, потому что компонент
// в этом файле уже называется Search
import { Search as SearchIcon } from "lucide-react";

// Поиск в шапке: по Enter открывает каталог с текстом в адресе (/services?q=...)
function Search({ className = "" }) {
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();                                  // не перезагружать страницу
    const text = e.target.elements.q.value.trim();
    navigate(text ? `/services?q=${encodeURIComponent(text)}` : "/services");
  }

  return (
    <form onSubmit={handleSubmit} role="search" className={`relative ${className}`}>
      <SearchIcon
        className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
        aria-hidden="true"
      />
      <input
        name="q"
        type="search"
        placeholder="Поиск услуг"
        aria-label="Поиск услуг"
        className="w-full rounded-lg border border-gray-200 bg-white py-2 pl-9 pr-4 text-sm text-gray-800 outline-none placeholder:text-gray-400 focus:border-gray-400"
      />
    </form>
  );
}

export default Search;
