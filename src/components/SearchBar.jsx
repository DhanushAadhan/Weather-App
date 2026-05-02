import { useState } from "react";
import { MdSearch, MdHistory, MdClose } from "react-icons/md";
import { getRecentSearches } from "../utils/helpers";

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState("");
  const [showRecent, setShowRecent] = useState(false);
  const recent = getRecentSearches();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
      setShowRecent(false);
    }
  };

  const handleRecent = (city) => {
    setQuery(city);
    onSearch(city);
    setShowRecent(false);
  };

  return (
    <div className="relative w-full max-w-xl mx-auto">
      <form onSubmit={handleSubmit}>
        <div className="flex items-center bg-white/20 backdrop-blur-sm border border-white/30 rounded-2xl px-4 py-3 gap-3">
          <MdSearch size={22} className="text-white/80 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setShowRecent(true)}
            onBlur={() => setTimeout(() => setShowRecent(false), 150)}
            placeholder="Search city... e.g. Chennai, London, Tokyo"
            className="flex-1 bg-transparent text-white placeholder-white/60 text-sm outline-none"
            autoComplete="off"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="text-white/60 hover:text-white transition"
            >
              <MdClose size={18} />
            </button>
          )}
          <button
            type="submit"
            className="bg-white/20 hover:bg-white/30 text-white text-sm font-medium px-4 py-1.5 rounded-xl transition"
          >
            Search
          </button>
        </div>
      </form>

      {/* Recent searches dropdown */}
      {showRecent && recent.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl overflow-hidden z-50">
          <p className="text-xs font-semibold text-slate-400 px-4 pt-3 pb-1 uppercase tracking-wide">
            Recent Searches
          </p>
          {recent.map((city) => (
            <button
              key={city}
              onClick={() => handleRecent(city)}
              className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-slate-50 text-left transition"
            >
              <MdHistory size={16} className="text-slate-400" />
              <span className="text-sm text-slate-700">{city}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;