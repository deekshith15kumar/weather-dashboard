import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchCityData } from '../../features/weatherSlice';

export default function CityDetails() {
  const { q } = useParams();
  const dispatch = useDispatch();

  // Normalize key
  const normalizedQ = q.toLowerCase().replace(/\s+/g, '').replace(/,/g, '');
  const allCities = useSelector((s) => s.weather.cities);
  const weather = allCities[normalizedQ];
  const status = useSelector((s) => s.weather.status);

  // Fetch data if not available
  useEffect(() => {
    if (!weather) {
      dispatch(fetchCityData({ q }));
    }
  }, [dispatch, q, weather]);

  if (status === 'loading' || !weather) {
    return (
      <div className="city-details loading">
        <h2>{q}</h2>
        <p>Loading detailed forecast...</p>
      </div>
    );
  }

  const current = weather.current?.current || weather.current;
  const location = weather.current?.location || {};
  const forecastDays = weather.forecast?.forecast?.forecastday || [];
  const hours = forecastDays.length ? forecastDays[0].hour || [] : [];
  

  return (
    <div className="city-details">
      <h2>
        {location?.name || q}, {location?.country || ''}
      </h2>

      {/* 🌤 Current Weather */}
      <div className="current-weather">
        {current?.condition?.icon && (
          <img src={`https:${current.condition.icon}`} alt="icon" />
        )}
        <p>{current?.condition?.text || 'N/A'}</p>
        <p>Temperature: {current?.temp_c ?? '--'}°C</p>
        <p>Humidity: {current?.humidity ?? '--'}%</p>
        <p>Wind: {current?.wind_kph ?? '--'} kph</p>
      </div>

      {/* 📅 Forecast + Hourly */}
      <div className="weather-sections">
        {/* 7-Day Forecast */}
        <div className="forecast">
          <h3>7-Day Forecast</h3>
          <div className="forecast-grid">
            {forecastDays.length > 0 ? (
              forecastDays.map((day) => (
                <div key={day.date} className="forecast-day">
                  <p>{day.date}</p>
                  <img src={`https:${day.day.condition.icon}`} alt="icon" />
                  <p>{day.day.condition.text}</p>
                  <p>
                    Max: {day.day.maxtemp_c}°C / Min: {day.day.mintemp_c}°C
                  </p>
                </div>
              ))
            ) : (
              <p>No forecast data available</p>
            )}
          </div>
        </div>

        {/* ⏰ Hourly Data */}
        <div className="hourly">
          <h3>Hourly Data (Today)</h3>
          <div className="hourly-grid">
            {hours.length > 0 ? (
              hours.slice(0, 12).map((hour, i) => (
                <div key={i} className="hour-card">
                  <p>{hour.time.split(' ')[1]}</p>
                  <img src={`https:${hour.condition.icon}`} alt="icon" />
                  <p>{hour.temp_c}°C</p>
                </div>
              ))
            ) : (
              <p>No hourly data available</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
