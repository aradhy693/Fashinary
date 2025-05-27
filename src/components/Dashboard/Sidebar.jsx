'use client'
import React from 'react';

const Sidebar = ({ activeSection, setActiveSection, user }) => {
  const navItems = [
    { id: 'profile', label: 'Profile', icon: '👤' },
    { id: 'contact', label: 'Contact', icon: '📞' },
    { id: 'portfolio', label: 'Portfolio', icon: '🖼️' },
    { id: 'posts', label: 'Posts', icon: '📝' },
    { id: 'settings', label: 'Settings', icon: '⚙️' }
  ];

  return (
    <aside className="flex flex-col w-[280px] border-r border-gray-200 bg-white shadow-sm">
      {/* Top user section */}
      <div className="flex flex-col items-center border-b border-gray-200 py-6 relative">
        <img
          alt="User profile"
          className="w-24 h-24 rounded-full object-cover border-4 border-purple-200"
          height={96}
          src={user?.image || '/logo.png'}
          width={96}
        />

        <div className="mt-3 flex flex-col items-center text-gray-900">
          <span className="font-semibold text-base">{user?.name || 'Guest User'}</span>
          <p className="mt-1 text-xs text-gray-500">Welcome back 👋</p>
        </div>
      </div>

      {/* Navigation menu */}
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveSection(item.id)}
            className={`w-full flex items-center p-3 rounded-lg font-medium ${
              activeSection === item.id
                ? 'bg-purple-100 text-purple-700'
                : 'hover:bg-gray-50 text-gray-700'
            } transition-colors duration-200`}
            aria-label={`Switch to ${item.label} section`}
          >
            <span className="text-xl mr-3" aria-hidden="true">
              {item.icon}
            </span>
            {item.label}
          </button>
        ))}
      </nav>

      {/* Bottom logo section */}
      <div className="flex items-center justify-center px-6 py-4 border-t border-gray-200">
        <img 
          src="/logo2.png" 
          alt="Company logo" 
          className="h-8 w-auto"
        />
      </div>
    </aside>
  );
};

export default Sidebar;
