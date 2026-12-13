import { describe } from "../api";

export default function Current({ place, data, unit }) {
  const c = data.current;
  const { label, icon } = describe(c.weather_code);
  return (
    <section className="current">
      <div>
        <h2>{place.name}</h2>
        <p className="where">{[place.region, place.country].filter(Boolean).join(", ")}</p>
        <p className="temp">{Math.round(c.temperature_2m)}°{unit}</p>
        <p className="label">{label}</p>
      </div>
      <div className="icon" aria-hidden="true">{icon}</div>
      <dl>
        <div><dt>Feels like</dt><dd>{Math.round(c.apparent_temperature)}°{unit}</dd></div>
        <div><dt>Humidity</dt><dd>{c.relative_humidity_2m}%</dd></div>
        <div><dt>Wind</dt><dd>{Math.round(c.wind_speed_10m)} km/h</dd></div>
      </dl>
    </section>
  );
}
