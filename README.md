# Weather Analytics Dashboard

This project implements the Weather Analytics Dashboard assignment provided by the user.  
Features:
- Dashboard with summary cards for multiple cities (current temp, icon, humidity, wind)
- Click into city for detailed view (hourly, 5-7 day forecast, pressure, dew point, UV index)
- Search with API-based autocomplete
- Favorites persisted between sessions
- Charts (temperature, precipitation, wind) using Recharts
- Celsius / Fahrenheit toggle
- Real-time data refresh (default 60s)
- Caching system to reduce API calls
- Optional Google Sign-In via Firebase (bonus)

## Setup

1. Copy `.env.example` to `.env` and fill your WeatherAPI key and optional Firebase config.
2. Install:
```
npm install
```
3. Run:
```
npm start
```

## Notes
- Uses WeatherAPI (https://www.weatherapi.com/) endpoints. Replace `REACT_APP_WEATHER_API_KEY`.
- Caching: responses are cached in localStorage for 5 minutes by default; real-time fetch still occurs every 60s for favorites/dashboard.
- Google Sign-In requires Firebase project setup — see `src/firebaseConfig.js`.

