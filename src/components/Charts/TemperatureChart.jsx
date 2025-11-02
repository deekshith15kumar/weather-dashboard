import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from 'recharts';

export default function TemperatureChart({forecast}){
  // Build hourly series (flatten)
  const data = forecast.forecastday.flatMap(fd => fd.hour.map(h => ({ time: h.time.split(' ')[1], temp: h.temp_c })));
  return (
    <div className="chart card">
      <h4>Hourly Temperature (°C)</h4>
      <LineChart width={800} height={250} data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="time" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="temp" stroke="#8884d8" dot={false} />
      </LineChart>
    </div>
  );
}
