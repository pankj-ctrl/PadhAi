import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen, Timer, LayoutDashboard, User, LogOut } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();

  // Helper function to highlight active links
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo Section */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-indigo-600 p-2 rounded-lg">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900 tracking-tight">
                Padh<span className="text-indigo-600">AI</span>
              </span>
            </Link>
          </div>

          {/* Center Navigation Links */}
          <div className="hidden md:flex space-x-8">
            <Link 
              to="/dashboard" 
              className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/dashboard') ? 'text-indigo-600 bg-indigo-50' : 'text-gray-600 hover:text-indigo-600 hover:bg-gray-50'
              }`}
            >
              <LayoutDashboard className="h-4 w-4" />
              Dashboard
            </Link>
            <Link 
              to="/timer" 
              className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/timer') ? 'text-indigo-600 bg-indigo-50' : 'text-gray-600 hover:text-indigo-600 hover:bg-gray-50'
              }`}
            >
              <Timer className="h-4 w-4" />
              Pomodoro
            </Link>
          </div>

          {/* Right Section (Profile / Auth) */}
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-indigo-600 transition-colors">
              <User className="h-5 w-5" />
              <span className="hidden sm:block">Profile</span>
            </button>
            <button className="bg-gray-100 p-2 rounded-full text-gray-500 hover:bg-red-50 hover:text-red-600 transition-colors">
              <LogOut className="h-4 w-4" />
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;