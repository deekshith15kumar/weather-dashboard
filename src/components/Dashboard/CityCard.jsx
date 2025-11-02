import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addFavorite, removeFavorite } from '../../features/favoritesSlice';

export default function CityCard({ cityKey, data }) {
  const dispatch = useDispatch();
  const favs = useSelector((s) => s.favorites.list);
  const isFav = favs.includes(cityKey);

  if (!data || !data.current) {
    return (
      <div className="city-card">
        <h3>{cityKey}</h3>
        <p>Loading weather data...</p>
      </div>
    );
  }

  const { temp_c, condition, humidity, wind_kph } = data.current.current || data.current;
  const icon = condition?.icon ? `https:${condition.icon}` : '';
  const text = condition?.text || 'N/A';

  return (
    <div className="city-card">
      <div className="card-header">
        <h3>{cityKey}</h3>
        <button
          onClick={() =>
            isFav ? dispatch(removeFavorite(cityKey)) : dispatch(addFavorite(cityKey))
          }
        >
          {isFav ? '★' : '☆'}
        </button>
      </div>
      <div className="card-body">
        {icon && <img src={icon} alt="weather icon" />}
        <p>{text}</p>
        <div className="temp">{temp_c ?? '--'}°C</div>
        <div>Humidity: {humidity ?? '--'}%</div>
        <div>Wind: {wind_kph ?? '--'} kph</div>
        <Link to={`/city/${encodeURIComponent(cityKey)}`}>Details</Link>
      </div>
    </div>
  );
}
