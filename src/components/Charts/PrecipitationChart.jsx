import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export default function PrecipitationChart({forecast}){
  const data = forecast.forecastday.map(fd => ({ date: fd.date, precip: fd.day.totalprecip_mm }));
  return (
    <div className="chart card">
      <h4>Daily Precipitation (mm)</h4>
      <BarChart width={600} height={250} data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="precip" />
      </BarChart>
    </div>
  );
}
