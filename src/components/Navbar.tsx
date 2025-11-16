/**
 * Top Navigation Bar Component
 * Provides header with search, notifications, and user profile
 */

import React, { useState } from 'react';
import { Bell, Search, User } from 'lucide-react';

interface NavbarProps {
  onSearch?: (query: string) => void;
}

/**
 * Navbar component with search and user actions
 */
export const Navbar: React.FC<NavbarProps> = ({ onSearch }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(searchQuery);
  };

  return (
    <header className="fixed top-0 right-0 z-30 h-16 w-full lg:w-[calc(100%-16rem)] border-b border-gray-200 bg-white shadow-sm">
      <div className="flex h-full items-center justify-between px-4 sm:px-6">
        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex-1 max-w-md mr-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-gray-50 py-2 pl-10 pr-4 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
            />
          </div>
        </form>

        {/* Right Side Actions */}
        <div className="flex items-center gap-4">
          {/* Notifications */}
          <button className="relative rounded-lg p-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900">
            <Bell className="h-5 w-5" />
            <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500"></span>
          </button>

          {/* User Profile */}
          <button className="flex items-center gap-2 rounded-lg px-2 sm:px-3 py-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-100 text-primary-600">
              <User className="h-5 w-5" />
            </div>
            <span className="hidden sm:inline text-sm font-medium">Admin</span>
          </button>
        </div>
      </div>
    </header>
  );
};

