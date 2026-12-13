import { useState } from "react";
import { searchPlaces } from "../api";

export default function SearchBar({ onSelect }) {
  const [text, setText] = useState("");
  const [results, setResults] = useState([]);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setBusy(true);
    setMessage("");
    try {
      const found = await searchPlaces(text.trim());
      setResults(found);
      if (!found.length) setMessage(`No places found for "${text}". Try another spelling.`);
    } catch (err) {
      setMessage(err.message);
    } finally {
      setBusy(false);
    }
  };

  const pick = (p) => {
    onSelect(p);
    setResults([]);
    setText("");
  };

  return (
    <div className="search">
      <form onSubmit={submit}>
        <input
          placeholder="Search for a city"
          aria-label="City name"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit" disabled={busy}>{busy ? "Searching…" : "Search"}</button>
      </form>
      {message && <p className="status">{message}</p>}
      {results.length > 0 && (
        <ul>
          {results.map((r) => (
            <li key={`${r.latitude},${r.longitude}`}>
              <button onClick={() => pick(r)}>
                {r.name}{r.region && `, ${r.region}`} <span>{r.country}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
