"use client";

import { setMenuQuery, useMenuQuery } from "@/lib/menu-search-store";
import { CloseIcon, SearchIcon } from "../icons";
import { jumpTo } from "./menu-bar";

/** The search of the top band (accent-insensitive, every word), shared with the bar's. */
export function MenuSearchField() {
  const query = useMenuQuery();
  return (
    <form
      role="search"
      className="mtop__search"
      onSubmit={(e) => {
        e.preventDefault();
        (e.currentTarget.querySelector("input") as HTMLInputElement | null)?.blur();
        jumpTo("carte-liste");
      }}
    >
      <SearchIcon size={20} className="mtop__search-icon" />
      <input
        type="search"
        enterKeyHint="search"
        autoComplete="off"
        spellCheck={false}
        placeholder="Rechercher un plat"
        aria-label="Rechercher un plat"
        value={query}
        onChange={(e) => setMenuQuery(e.target.value)}
        className="mtop__field"
      />
      {query && (
        <button type="button" className="mtop__clear" onClick={() => setMenuQuery("")} aria-label="Effacer la recherche">
          <CloseIcon size={18} />
        </button>
      )}
    </form>
  );
}
