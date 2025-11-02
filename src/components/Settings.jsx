import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setUnit, setRefreshInterval } from '../features/settingsSlice';

export default function Settings(){
  const settings = useSelector(s=>s.settings);
  const dispatch = useDispatch();
  return (
    <div className="settings card">
      <h3>Settings</h3>
      <div>
        <label>Unit</label>
        <select value={settings.unit} onChange={(e)=>dispatch(setUnit(e.target.value))}>
          <option value="C">Celsius</option>
          <option value="F">Fahrenheit</option>
        </select>
      </div>
      <div>
        <label>Refresh Interval (seconds)</label>
        <input type="number" value={settings.refreshInterval} onChange={(e)=>dispatch(setRefreshInterval(Number(e.target.value)))} />
      </div>
    </div>
  );
}
