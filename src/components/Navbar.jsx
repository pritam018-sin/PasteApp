import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  const linkClasses = ({ isActive }) =>
    `px-4 py-2 rounded-md text-white font-semibold transition duration-300 ${
      isActive
        ? 'bg-gradient-to-r from-purple-500 to-indigo-500 shadow-lg shadow-indigo-500/30'
        : 'hover:bg-white/10 hover:text-purple-300'
    }`;

  return (
    <nav className="w-full px-6 py-4 bg-[#0f172a] border-b border-indigo-600 shadow-md flex justify-between items-center">
      <div className="text-2xl font-bold text-white drop-shadow-sm tracking-wide">
        PasteBook
      </div>
      <div className="flex gap-6">
        <NavLink to="/" className={linkClasses}>
          Home
        </NavLink>
        <NavLink to="/pastes" className={linkClasses}>
          Pastes
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;

