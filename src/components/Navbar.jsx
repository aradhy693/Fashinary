'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Menu, Transition } from '@headlessui/react';
import Image from 'next/image';
import axios from 'axios';

const Navbar = () => {
  const router = useRouter();
  const [user, setUser] = useState(null);

  // Load user from localStorage and fetch profile
  useEffect(() => {
    const token = localStorage.getItem('fashionaryToken');
    if (token) {
      fetchUserProfile(token);
    }
  }, []);

  const fetchUserProfile = async (token) => {
    try {
      const response = await axios.get('/api/auth/me', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setUser(response.data.user);
    } catch (error) {
      console.error('User fetch failed', error);
      setUser(null);
      localStorage.removeItem('fashionaryToken');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('fashionaryToken');
    setUser(null);
  };

  // Use this function for the Get Started button
  const handleNavigateToAuth = () => {
    router.push('/auth');
  };

  const isLoggedIn = !!user;

  return (
    <header className="flex flex-wrap lg:justify-start lg:flex-nowrap z-50 w-full py-4 bg-white shadow-sm">
      <nav className="max-w-7xl w-full flex flex-wrap justify-between items-center px-4 md:px-6 lg:px-8 mx-auto">
        {/* Logo Section */}
        <div className="flex items-center">
          <a href="/" className="flex items-center focus:outline-none">
            <Image
              src="/logo2.png"
              alt="Company Logo"
              width={400}
              height={100}
              className="h-auto w-40"
            />
          </a>
        </div>

        {/* Auth Section */}
        <div className="flex items-center gap-4">
          {!isLoggedIn ? (
            <>
              <div className="lg:hidden flex items-center gap-2">
                <button
                  onClick={handleNavigateToAuth}
                  className="p-2 px-3 bg-[#6A0DAD] hover:bg-[#5e0ba3] text-white rounded-full transition-colors"
                >
                  Get Started
                </button>
              </div>
              <div className="hidden lg:flex items-center gap-3">
                <button
                  onClick={handleNavigateToAuth}
                  className="px-6 py-2 text-sm font-medium bg-[#6A0DAD] hover:bg-[#5e0ba3] text-white rounded-full transition-colors shadow-sm"
                >
                  Get Started
                </button>
              </div>
            </>
          ) : (
            <Menu as="div" className="relative">
              <Menu.Button className="flex items-center focus:outline-none">
                <div className="w-10 h-10 rounded-full bg-gray-100 border-2 border-transparent hover:border-[#6A0DAD] overflow-hidden transition-all">
                  <Image
                    src={user?.avatar || '/avatar-placeholder.jpg'}
                    alt="User avatar"
                    width={40}
                    height={40}
                    className="object-cover w-full h-full"
                  />
                </div>
              </Menu.Button>

              <Transition
                enter="transition ease-out duration-100"
                enterFrom="transform opacity-0 scale-95"
                enterTo="transform opacity-100 scale-100"
                leave="transition ease-in duration-75"
                leaveFrom="transform opacity-100 scale-100"
                leaveTo="transform opacity-0 scale-95"
              >
                <Menu.Items className="absolute right-0 mt-2 w-48 origin-top-right bg-white rounded-lg shadow-lg py-2 ring-1 ring-black ring-opacity-5 focus:outline-none">
                  <Menu.Item>
                    {({ active }) => (
                      <button
                        onClick={handleLogout}
                        className={`${
                          active ? 'bg-gray-50' : ''
                        } w-full px-4 py-2.5 text-left text-sm text-gray-700`}
                      >
                        Logout
                      </button>
                    )}
                  </Menu.Item>
                </Menu.Items>
              </Transition>
            </Menu>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
