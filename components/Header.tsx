
import React from 'react';
import { NavLink } from 'react-router-dom';
import { HomeIcon } from './icons/HomeIcon';
import { GraduationCapIcon } from './icons/GraduationCapIcon';
import { BookOpenIcon } from './icons/BookOpenIcon';
import { CalendarIcon } from './icons/CalendarIcon';
import { UserIcon } from './icons/UserIcon';
import { SearchIcon } from './icons/SearchIcon';


const Header: React.FC = () => {
  const navItems = [
    { path: '/home', label: 'Home', icon: <HomeIcon className="w-5 h-5" /> },
    { path: '/discover', label: 'Discover', icon: <SearchIcon className="w-5 h-5" /> },
    { path: '/quiz', label: 'Quiz', icon: <GraduationCapIcon className="w-5 h-5" /> },
    { path: '/timeline', label: 'Timeline', icon: <CalendarIcon className="w-5 h-5" /> },
    { path: '/library', label: 'Library', icon: <BookOpenIcon className="w-5 h-5" /> },
    { path: '/profile', label: 'Profile', icon: <UserIcon className="w-5 h-5" /> },
  ];

  const activeLinkClass = "bg-sky-100 text-sky-700";
  const inactiveLinkClass = "text-gray-600 hover:bg-gray-100 hover:text-gray-900";

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <NavLink to="/home" className="text-2xl font-bold text-sky-600">
            Disha
          </NavLink>
          <nav className="hidden md:flex items-center space-x-2">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive ? activeLinkClass : inactiveLinkClass}`
                }
              >
                {item.icon}
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
