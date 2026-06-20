'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';

export function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {

    const tokenMatch = document.cookie.match(new RegExp('(^| )auth-token=([^;]+)'));

    if (tokenMatch) {
      setIsLoggedIn(true);
    } else {
      setIsLoggedIn(false);
    }
  }, [pathname]);

  const handleLogout = () => {
    document.cookie = 'auth-token=; path=/; max-age=0';
    setIsLoggedIn(false);
    router.push('/login');
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-blue-600 tracking-tight">
          ITMS
        </Link>

        {isLoggedIn ? (
          <div className="flex items-center space-x-4">
            <button 
              onClick={handleLogout}
              className="text-sm text-red-600 hover:text-red-800 font-medium"
            >
              Logout
            </button>
          </div>
        ) : (
          <nav className="text-sm font-medium text-gray-600">
            Internal Ticket Management System
          </nav>
        )}
      </div>
    </header>
  );
}
