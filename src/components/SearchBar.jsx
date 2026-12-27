import { useState } from "react";
import { Search } from "lucide-react";

export default function SearchBar({ onSearch, unit, onToggleUnit }) {
  const [query, setQuery] = useState("");
  const submit = (e) => {
    e.preventDefault();
    onSearch(query.trim());
  };

  return (
    <form onSubmit={submit}>
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search a city, e.g. Tokyo" aria-label="City name" />
      <button type="submit" aria-label="Search"><Search size={18} /></button>
      <button type="button" onClick={onToggleUnit} aria-label="Switch temperature unit">°{unit}</button>
    </form>
  );
}
