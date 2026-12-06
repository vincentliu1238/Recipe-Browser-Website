import { useState } from "react";
import Filter from "./Filter";

const Search = ({ onSearch }) => {
  const [query, setQuery] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch?.(query.trim());
  };

  return (
    <div className="max-w-xl mx-auto mt-6 px-4">
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-1 rounded-full border-2 border-graham bg-white p-1 
                                              focus-within:ring-2 focus-within:ring-toast"
      >

        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for recipes..."
          aria-label="Search for recipes"
          className="flex-1 min-w-0 bg-transparent px-4 py-2 focus:outline-none"
        />

        <Filter />

        <button
          type="submit"
          className="rounded-full bg-toast px-4 py-2 font-bold"
        >
          Search
        </button>

      </form>
    </div>
  );
};

export default Search;
