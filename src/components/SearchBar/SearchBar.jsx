import React from 'react';

const SearchBar = ({ search, setSearch }) => {
  return (
    <div className="mb-6">
      <div className="relative">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search expenses by title or category..."
          className="w-full px-4 py-2.5 pl-10 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl focus:ring-2 focus:ring-purple-400/50 focus:border-transparent transition-all text-white placeholder-white/30"
        />
        <span className="absolute left-3.5 top-3 text-white/30">🔍</span>
      </div>
    </div>
  );
};

export default SearchBar;