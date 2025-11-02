import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { searchCities } from '../api/weatherService';

export default function SearchBar(){
  const [q, setQ] = useState('');
  const [results, setResults] = useState([]);
  const nav = useNavigate();

  async function onChange(e){
    const v = e.target.value;
    setQ(v);
    if(v.length >= 2){
      try {
        const r = await searchCities(v);
        setResults(r);
      } catch(e){
        setResults([]);
      }
    } else {
      setResults([]);
    }
  }

  function goCity(s){
    setQ('');
    setResults([]);
    nav(`/city/${encodeURIComponent(s)}`);
  }

  return (
    <div className="searchbar">
      <input value={q} onChange={onChange} placeholder="Search city..." />
      {results.length>0 && (
        <ul className="search-results">
          {results.map(r=>(
            <li key={r.url} onClick={()=>goCity(r.name)}>{r.name}, {r.country}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
