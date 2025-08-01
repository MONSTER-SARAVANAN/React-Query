import React from 'react';
import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom';
import Home from './components/Home';
import RegularFetch from './components/RegularFetch';

const App = () => {
  const neonTextShadow = (color) => ({
    textShadow: `0 0 5px ${color}, 0 0 10px ${color}, 0 0 15px ${color}`
  });

  return (
    <BrowserRouter>
      <nav className="bg-black p-4 shadow-xl flex justify-center space-x-8 rounded-b-xl border-b-2 border-neon-cyan">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `text-lg font-bold px-5 py-2 rounded-full transition-all duration-300 ease-in-out uppercase
            ${isActive
              ? 'bg-neon-green text-black shadow-neon-green scale-110' 
              : 'text-neon-cyan hover:text-white hover:scale-105 hover:shadow-neon-cyan' 
            }`
          }
          style={({ isActive }) => ({
            ...neonTextShadow(isActive ? '#00FF00' : '#00FFFF') 
          })}
        >
          Home
        </NavLink>
        <NavLink
          to="/regular"
          className={({ isActive }) =>
            `text-lg font-bold px-5 py-2 rounded-full transition-all duration-300 ease-in-out uppercase
            ${isActive
              ? 'bg-neon-pink text-black shadow-neon-pink scale-110' 
              : 'text-neon-yellow hover:text-white hover:scale-105 hover:shadow-neon-yellow' 
            }`
          }
          style={({ isActive }) => ({
            ...neonTextShadow(isActive ? '#FF69B4' : '#FFFF00') 
          })}
        >
          Regular Fetch
        </NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/regular" element={<RegularFetch />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;