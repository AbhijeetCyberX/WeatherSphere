# WeatherSphere — Multi-Page React Weather Application

WeatherSphere is a client-side multi-page weather dashboard built with React, Vite, and React Router. It fetches live weather metrics from the Open-Meteo REST API and persists user preferences (Temperature Unit and Dark/Light Theme) in browser `localStorage`.

## API Choice
- **Provider:** Open-Meteo Forecast API (`https://api.open-meteo.com/v1/forecast`)
- **Why:** Free JSON REST API with CORS enabled and no API key required, avoiding exposed client-side secrets.

## Environment Variables
- None required.

## Local Setup Commands
```bash
npm install
npm run dev