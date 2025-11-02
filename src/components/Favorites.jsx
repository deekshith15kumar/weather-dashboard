import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

export default function Favorites(){
  const favs = useSelector(s=>s.favorites.list);
  const nav = useNavigate();
  return (
    <div className="favorites">
      {favs.map(f=> <button key={f} onClick={()=>nav(`/city/${encodeURIComponent(f)}`)}>{f}</button>)}
    </div>
  );
}
