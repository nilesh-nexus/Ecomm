'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { useAuthStore } from "@/stores/useUserAuth";

const UserSection = ({ user }) => {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const nameParts = user?.name ? user.name.split(' ') : [];
  const firstInitial = nameParts[0]?.charAt(0).toUpperCase() || '';
  const lastInitial = nameParts[1]?.charAt(0).toUpperCase() || '';
  const initials = `${firstInitial}${lastInitial}`;
  const profileImage = user?.profileImage || null;
  
  const handleNavigation = (path: string) => {
    setIsOpen(false);
    router.push(path);
  };

  const handleLogout = async () => {
    try {
      await axios.post('http://localhost:5000/logout', {}, { withCredentials: true });
      useAuthStore.getState().clearUser();
      router.push('/');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <div className="relative inline-block text-left">
      <button
        className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-teal-500 to-teal-800 text-white font-bold text-lg shadow-md hover:scale-105 transition-transform"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        {profileImage ? (
          <img
            src={profileImage}
            alt="User Avatar"
            className="w-10 h-10 rounded-full object-cover"
          />
        ) : (
          initials
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-3 w-48 bg-white rounded-xl shadow-xl z-50 transition-all duration-300 transform scale-100">
          <ul className="py-3 text-sm text-gray-700">
            <li>
              <button
                onClick={() => handleNavigation('/dashboard')}
                className="block w-full text-left px-4 py-2 hover:bg-gray-100 rounded-t-lg"
              >
                Dashboard
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavigation('/order')}
                className="block w-full text-left px-4 py-2 hover:bg-gray-100"
              >
                Orders
              </button>
            </li>
            <li>
              <button
                onClick={handleLogout}
                className="block w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100 rounded-b-lg"
              >
                Logout
              </button>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default UserSection;
