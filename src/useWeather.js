import { useEffect, useState } from "react";
import { getForecast } from "./api";

// Fetches a forecast whenever the place or unit changes.
export default function useWeather(place, unit) {
  const [state, setState] = useState({ data: null, loading: true, error: "" });

  useEffect(() => {
    let cancelled = false;
    setState((s) => ({ ...s, loading: true, error: "" }));
    getForecast(place, unit)
      .then((data) => !cancelled && setState({ data, loading: false, error: "" }))
      .catch((err) => !cancelled && setState({ data: null, loading: false, error: err.message }));
    return () => { cancelled = true; };
  }, [place, unit]);

  return state;
}
