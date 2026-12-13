# Skycast – Weather App

A weather app built with **React + Vite** using the free [Open-Meteo](https://open-meteo.com) API (**no API key needed**).

**Features:** city search with suggestions · current conditions · 7-day forecast · °C / °F toggle · recent searches · remembers your last city · loading and error states · responsive layout.

**Concepts practised:** `useEffect` data fetching with cleanup, async/await and `fetch`, custom hooks (`useWeather`, `useLocalStorage`), conditional rendering, URL query building, error handling.

## Run locally
```bash
npm install
npm run dev
```

## Deploy (pick one)
- **Netlify (drag and drop):** run `npm run build`, then drag the `dist` folder onto https://app.netlify.com/drop
- **Netlify / Vercel (Git):** push to GitHub, import the repo. Settings are already in `netlify.toml` / `vercel.json`.
- **GitHub Pages:** `npm run build`, then publish the `dist` folder.
