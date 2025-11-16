/**
 * Main App Component
 * Root component that sets up the layout with Sidebar and Navbar
 */

import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { Dashboard } from './components/Dashboard';

/**
 * Root App component
 * Manages layout structure: Sidebar, Navbar, and main content area
 */
function App() {
  const [activeNavItem, setActiveNavItem] = useState('dashboard');

  // Handle search from navbar
  const handleSearch = (query: string) => {
    console.log('Search query:', query);
    // Implement search functionality here
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar Navigation */}
      <Sidebar 
        activeItem={activeNavItem} 
        onItemClick={setActiveNavItem} 
      />

      {/* Main Content Area */}
      <main className="lg:ml-64 flex-1 overflow-y-auto w-full lg:w-auto">
        {/* Top Navbar */}
        <Navbar onSearch={handleSearch} />

        {/* Dashboard Content */}
        <div className="mt-16">
          <Dashboard />
        </div>
      </main>
    </div>
  );
}

export default App;

