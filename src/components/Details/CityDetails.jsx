import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCityData } from '../../features/weatherSlice';
import TemperatureChart from '../Charts/TemperatureChart';
import WindChart from '../Charts/WindChart';
import PrecipitationChart from '../Charts/PrecipitationChart';

export default function CityDetails(){
  const { q } = useParams();
  const city = decodeURIComponent(q);
  const dispatch = useDispatch();
  const weather = useSelector(s=>s.weather.cities[city]);
  useEffect(()=>{
    dispatch(fetchCityData({q:city, days:7}));
  }, [city, dispatch]);

  if(!weather) return <div>Loading...</div>;
  const { current, forecast } = weather;
  const days = forecast.forecastday;

  return (
    <div className="city-details">
      <h2>{city}</h2>
      <section className="summary">
        <div>Temp: {current.temp_c} °C</div>
        <div>Pressure: {current.pressure_mb} mb</div>
        <div>Dew Point: {current.dewpoint_c ?? 'N/A'}</div>
        <div>UV: {current.uv ?? 'N/A'}</div>
      </section>
      <section className="charts">
        <TemperatureChart forecast={forecast} />
        <PrecipitationChart forecast={forecast} />
        <WindChart forecast={forecast} />
      </section>
      <section className="hourly">
        <h3>Hourly</h3>
        <div className="hour-grid">
          {forecast.forecastday.flatMap(fd => fd.hour).map(h => (
            <div key={h.time_epoch} className="hour-cell">
              <div>{h.time}</div>
              <div>{h.temp_c} °C</div>
              <div>{h.condition.text}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
