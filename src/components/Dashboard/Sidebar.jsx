'use client'
import React from 'react';

const Sidebar = ({ activeSection, setActiveSection }) => {
  const navItems = [
    { id: 'profile', label: 'Profile', icon: '👤' },
    { id: 'contact', label: 'Contact', icon: '📞' },
    { id: 'portfolio', label: 'Portfolio', icon: '🖼️' },
    { id: 'posts', label: 'Posts', icon: '📝' },
    { id: 'settings', label: 'Settings', icon: '⚙️' }
  ];

  return (
    <aside className="flex flex-col w-[280px] border-r border-gray-200 bg-white">
      {/* Top user section */}
      <div className="flex flex-col items-center border-b border-gray-200 py-6 relative">
        {/* in this place i want the current user profile image  and its name with message so edit this also */}
        <img
          alt="User profile"
          className="w-24 h-24 rounded-full object-cover"
          height={96}
          src="https://storage.googleapis.com/a1aa/image/75337dc0-afa2-4c37-0f34-cf5248a99484.jpg"
          width={96}
        />

        <button
          aria-label="Current user profile"
          className="mt-3 flex items-center text-gray-900 font-semibold text-base leading-5 focus:outline-none"
        >
          Current User
          <span className="ml-2">John Doe</span>
        </button>
        <p className="mt-1 text-xs text-gray-500">Welcome back</p>
      </div>

      {/* Navigation menu */}
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveSection(item.id)}
            className={`w-full flex items-center p-3 rounded-lg ${
              activeSection === item.id
                ? 'bg-purple-100 text-purple-700'
                : 'hover:bg-gray-50'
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
      <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200 text-purple-700 font-semibold text-lg">
        <div className="flex items-center gap-2">
          <img 
            src="/logo.png" 
            alt="Company logo" 
            className="h-8 w-auto"
          />
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;