import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export default function WindChart({forecast}){
  const data = forecast.forecastday.map(fd => ({ date: fd.date, wind: fd.day.maxwind_kph }));
  return (
    <div className="chart card">
      <h4>Wind Speed (kph)</h4>
      <AreaChart width={600} height={250} data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Area type="monotone" dataKey="wind" stroke="#82ca9d" fillOpacity={0.3} />
      </AreaChart>
    </div>
  );
}
