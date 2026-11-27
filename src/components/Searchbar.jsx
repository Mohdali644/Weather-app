import React from "react";
import { Search } from "lucide-react";

const Searchbar = ({ city, setCity, onSearch }) => {
  return (
    <form
      onSubmit={onSearch}
      className="flex gap-5 absolute top-1/7 left-1/2 -translate-x-1/2 -translate-y-1/2  w-full max-w-md"
    >
      <input
        type="text"
        value={city}
        onChange={(e) => {
          setCity(e.target.value);
        }}
        placeholder="Search City...."
        className="flex px-5 py-2.5 bg-slate-800 border border-slate-800 text-white outline-none focus:border-sky-400 focus:border-2 rounded-3xl"
      />
      <button
        type="submit"
        className="px-6 active:scale-95 flex py-3 rounded-3xl w-auto bg-sky-500 hover:bg-sky-700 gap-2 cursor-pointer text-white font-medium items-center"
      >
        <Search size={18} />
        Search
      </button>
    </form>
  );
};

export default Searchbar;
