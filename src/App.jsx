import React from 'react';
import Login from "./components/Auth/Login";
import { Routes, Route, Link } from 'react-router-dom';
import Dashboard from './components/Dashboard/Dashboard';
import Settings from './components/Settings';
import SearchBar from './components/SearchBar';
import Favorites from './components/Favorites';
import CityDetails from './components/CityDetails/CityDetails';


export default function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Weather Analytics Dashboard</h1>
        <nav>
          <Link to="/">Dashboard</Link>
          <Link to="/settings">Settings</Link>
        </nav>
        <div className="header-controls">
          <SearchBar />
          <Favorites />
          <Login /> {/* 👈 Added Google Sign-In button here */}
        </div>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/city/:q" element={<CityDetails />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </main>
    </div>
  );
}
console.log("Weather API Key:", process.env.REACT_APP_WEATHER_API_KEY);

