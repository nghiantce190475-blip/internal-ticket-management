import React from 'react';

export function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-5xl mx-auto px-6 py-6 text-center text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} ITMS. Internal Ticket Management System.</p>
      </div>
    </footer>
  );
}
