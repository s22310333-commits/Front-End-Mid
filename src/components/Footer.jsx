// src/components/Footer.jsx
import React from 'react';

const Footer = () => {
  // Ambil tahun saat ini secara dinamis
  const currentYear = new Date().getFullYear();
  const yourName = "Valentino Milano Gufron"; // <-- Konten diganti di sini

  return (
    <footer className="w-full mt-10 p-6 border-t border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-center">
      <p className="text-sm text-gray-500 dark:text-gray-400">
        &copy; {currentYear} {yourName}. Dibangun dengan React & Tailwind CSS.
      </p>
      <div className="mt-2 text-xs text-gray-400 dark:text-gray-500">
        Data diambil dari JSON Server.
      </div>
    </footer>
  );
};

export default Footer;