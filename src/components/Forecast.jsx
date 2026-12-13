import { describe } from "../api";

export default function Forecast({ daily, unit }) {
  return (
    <section className="forecast" aria-label="7-day forecast">
      {daily.time.map((date, i) => {
        const { label, icon } = describe(daily.weather_code[i]);
        const day = i === 0 ? "Today" : new Date(date + "T00:00").toLocaleDateString(undefined, { weekday: "short" });
        return (
          <div className="day" key={date}>
            <p className="dname">{day}</p>
            <p className="dicon" title={label}>{icon}</p>
            <p className="range">
              <strong>{Math.round(daily.temperature_2m_max[i])}°</strong>{" "}
              <span>{Math.round(daily.temperature_2m_min[i])}°{unit}</span>
            </p>
            <p className="rain">{daily.precipitation_probability_max[i] ?? 0}% rain</p>
          </div>
        );
      })}
    </section>
  );
}
