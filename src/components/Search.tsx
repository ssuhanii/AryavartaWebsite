import React, { useState } from "react";
import { Search as SearchIcon } from "lucide-react";
import { RulerTile } from "../types";
import { rulerList } from "../data/rulerList";

interface SearchProps {
  onRulerSelect: (ruler: RulerTile) => void;
}

const Search: React.FC<SearchProps> = ({ onRulerSelect }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showResults, setShowResults] = useState(false);

  const filteredRulers = searchTerm.trim()
    ? rulerList.filter(
        (ruler) =>
          ruler.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          ruler.dynasty.toLowerCase().includes(searchTerm.toLowerCase()) ||
          ruler.region.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : [];

  const handleSelect = (ruler: RulerTile) => {
    onRulerSelect(ruler);
    setSearchTerm("");
    setShowResults(false);
  };

  return (
    <div className="w-full max-w-2xl mx-auto relative">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-text-dark mb-3">
          Search Rulers & Dynasties
        </h2>
        <p className="text-text-dark/70">
          Find your favorite historical figures and dynasties
        </p>
      </div>

      <div className="relative">
        <div className="relative">
          <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-text-dark/50 w-5 h-5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setShowResults(true);
            }}
            onFocus={() => setShowResults(true)}
            placeholder="Search by name, dynasty, or region..."
            className="w-full pl-12 pr-4 py-4 glass-morphism rounded-xl border-2 border-temple-gold/30 focus:border-temple-gold focus:outline-none text-text-dark placeholder-text-dark/50 font-medium transition-all"
          />
        </div>

        {/* Search Results */}
        {showResults && filteredRulers.length > 0 && (
          <div className="absolute top-full mt-2 w-full glass-morphism rounded-xl shadow-2xl max-h-96 overflow-y-auto z-50 border-2 border-temple-gold/30">
            {filteredRulers.map((ruler, index) => (
              <button
                key={index}
                onClick={() => handleSelect(ruler)}
                className="w-full px-4 py-3 text-left hover:bg-royal-saffron/10 transition-colors border-b border-temple-gold/10 last:border-b-0"
              >
                <div className="font-bold text-text-dark">{ruler.name}</div>
                <div className="text-sm text-text-dark/70">
                  {ruler.dynasty} • {ruler.region} • {ruler.period}
                </div>
              </button>
            ))}
          </div>
        )}

        {showResults && searchTerm && filteredRulers.length === 0 && (
          <div className="absolute top-full mt-2 w-full glass-morphism rounded-xl shadow-xl p-4 text-center text-text-dark/70 border-2 border-temple-gold/30">
            No rulers found matching "{searchTerm}"
          </div>
        )}
      </div>

      {/* Click outside to close */}
      {showResults && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowResults(false)}
        />
      )}
    </div>
  );
};

export default Search;
