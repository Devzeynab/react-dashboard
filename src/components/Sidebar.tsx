import React from 'react';
import { NavItem } from '../types';
import {
  LayoutDashboard,
  BarChart3,
  PieChart,
  TrendingUp,
  Settings,
  HelpCircle,
} from 'lucide-react';

// Navigation menu items
const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
  { id: 'analytics', label: 'Analytics', icon: 'analytics' },
  { id: 'reports', label: 'Reports', icon: 'reports' },
  { id: 'trends', label: 'Trends', icon: 'trends' },
  { id: 'settings', label: 'Settings', icon: 'settings' },
  { id: 'help', label: 'Help', icon: 'help' },
];

// Icon mapping
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  dashboard: LayoutDashboard,
  analytics: BarChart3,
  reports: PieChart,
  trends: TrendingUp,
  settings: Settings,
  help: HelpCircle,
};

interface SidebarProps {
  activeItem?: string;
  onItemClick?: (itemId: string) => void;
}

/**
 * Sidebar component with navigation menu
 */
export const Sidebar: React.FC<SidebarProps> = ({ activeItem = 'dashboard', onItemClick }) => {
  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 bg-gray-900 text-white transition-transform hidden lg:block">
      {/* Logo/Brand */}
      <div className="flex h-16 items-center justify-center border-b border-gray-800">
        <h1 className="text-xl font-bold text-primary-400">Dashboard</h1>
      </div>

      {/* Navigation Menu */}
      <nav className="mt-6 px-3">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const Icon = iconMap[item.icon];
            const isActive = activeItem === item.id;

            return (
              <li key={item.id}>
                <button
                  onClick={() => onItemClick?.(item.id)}
                  className={`w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-primary-600 text-white'
                      : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                  }`}
                >
                  {Icon && <Icon className="h-5 w-5" />}
                  <span>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-gray-800 p-4">
        <p className="text-xs text-gray-400">
          © 2024 Dashboard App
        </p>
      </div>
    </aside>
  );
};

