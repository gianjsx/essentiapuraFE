import { useState } from "react";
import { usePerfum } from "../context/ContextPerfum";

const SearchBar = () => {
  const { findPerfum } = usePerfum();
  const [searchBar, setSearchBar] = useState("");
  return (
    <div>
      <input
        type="text"
        className="inputSearch"
        placeholder="Buscar Perfume"
        value={searchBar}
        onChange={(e) => {
          setSearchBar(e.target.value);
          findPerfum(e.target.value);
        }}
      />
      <span
        className="eraseSearchBoxText"
        onClick={() => {
          setSearchBar("");
          findPerfum("");
        }}
      >
        X
      </span>
    </div>
  );
};

export default SearchBar;
