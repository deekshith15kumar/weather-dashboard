import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import CityCard from './CityCard';
import { fetchCityData } from '../../features/weatherSlice';
import { addFavorite } from '../../features/favoritesSlice';

const DEFAULT_CITIES = ['London', 'Hyderabad', 'Mumbai', 'Tokyo'];

export default function Dashboard() {
  const dispatch = useDispatch();
  const weather = useSelector((s) => s.weather);
  const favorites = useSelector((s) => s.favorites.list);
  const refresh = useSelector((s) => s.settings.refreshInterval);
  const [cities, setCities] = useState(DEFAULT_CITIES);

  useEffect(() => {
    const all = Array.from(new Set([...favorites, ...cities]));
    setCities(all);
  }, [favorites]);

  useEffect(() => {
    cities.forEach((c) => {
      dispatch(fetchCityData({ q: c, days: 7 }));
    });
    const id = setInterval(() => {
      cities.forEach((c) => dispatch(fetchCityData({ q: c, days: 7 })));
    }, refresh * 1000);
    return () => clearInterval(id);
  }, [cities, dispatch, refresh]);

  // ✅ match city names flexibly
  const getCityData = (cityName) => {
    const entry = Object.entries(weather.cities).find(([key]) =>
      key.toLowerCase().includes(cityName.toLowerCase())
    );
    return entry ? entry[1] : null;
  };

  return (
    <div className="dashboard">
      {cities.map((c) => {
        const d = getCityData(c);
        return <CityCard key={c} cityKey={c} data={d} />;
      })}
    </div>
  );
}
