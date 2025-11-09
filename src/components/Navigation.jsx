import React from 'react';
import { NavLink } from 'react-router-dom';
import { Layers, Play, BookOpen, Pen } from 'lucide-react';

export default function Navigation() {
  const navLinks = [
    { to: '/simulator', label: 'Simulator', icon: Play },
    { to: '/library', label: 'Library', icon: BookOpen },
    { to: '/editor', label: 'Model Editor', icon: Pen },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-sm border-b border-slate-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <NavLink to="/simulator" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-2 rounded-lg shadow-lg">
              <Layers className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Origami Simulator</h1>
              <p className="text-xs text-slate-400">Physics-Based Folding</p>
            </div>
          </NavLink>

          {/* Navigation Links */}
          <div className="flex items-center gap-2">
            {navLinks.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/50'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                {label}
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
