import { useState } from "react";
import useLocalStorage from "./useLocalStorage";
import useWeather from "./useWeather";
import SearchBar from "./components/SearchBar";
import Current from "./components/Current";
import Forecast from "./components/Forecast";
import "./App.css";

const DEFAULT_PLACE = { name: "New Delhi", region: "Delhi", country: "India", latitude: 28.6139, longitude: 77.209 };

export default function App() {
  const [place, setPlace] = useLocalStorage("skycast.place", DEFAULT_PLACE);
  const [unit, setUnit] = useLocalStorage("skycast.unit", "C");
  const [recent, setRecent] = useLocalStorage("skycast.recent", []);
  const { data, loading, error } = useWeather(place, unit);

  const choose = (p) => {
    setPlace(p);
    setRecent((prev) => [p, ...prev.filter((r) => r.name !== p.name)].slice(0, 5));
  };

  return (
    <main className="app">
      <header>
        <h1>Skycast</h1>
        <div className="unit" role="group" aria-label="Temperature unit">
          {["C", "F"].map((u) => (
            <button key={u} className={unit === u ? "on" : ""} onClick={() => setUnit(u)}>°{u}</button>
          ))}
        </div>
      </header>

      <SearchBar onSelect={choose} />

      {recent.length > 0 && (
        <div className="recent">
          {recent.map((r) => (
            <button key={r.name} onClick={() => setPlace(r)}>{r.name}</button>
          ))}
        </div>
      )}

      {error && <p className="error" role="alert">{error} Check your connection and try again.</p>}
      {loading && !data && <p className="status">Loading forecast…</p>}
      {data && (
        <>
          <Current place={place} data={data} unit={unit} />
          <Forecast daily={data.daily} unit={unit} />
        </>
      )}
    </main>
  );
}
