// src/components/ExperienceItem.jsx
import React from 'react';
import { FaCalendarAlt, FaBuilding, FaClipboardList } from 'react-icons/fa';

const ExperienceItem = ({ experience }) => {
  return (
    // 1. Tambahkan warna latar belakang default (misalnya abu-abu gelap)
    // 2. Terapkan efek hover:bg-indigo-700 untuk perubahan warna saat di-hover.
    // 3. Hapus border-l-4 dan ganti dengan padding & shadow untuk tampilan kotak
    
    <div className="relative p-6 rounded-xl shadow-lg 
                    bg-gray-800 dark:bg-gray-900 border border-gray-700
                    transition duration-300 transform 
                    hover:bg-indigo-700 hover:shadow-2xl">
      
      {/* Circle Icon Timeline (Hanya visual, bisa dipertahankan di luar atau diubah posisinya) */}
      {/* Kita pertahankan titik di kiri agar tetap terlihat seperti timeline */}
      <div className="absolute w-4 h-4 bg-indigo-500 rounded-full -top-1 -left-2.5 
                      border-4 border-gray-100 dark:border-gray-800 shadow-md"></div>
      
      {/* Judul Posisi: Awalnya Putih/Terang (text-white) */}
      <h3 className="text-xl font-bold text-white dark:text-gray-100">
        {experience.title}
      </h3>

      {/* Perusahaan: Awalnya Putih/Terang (text-gray-300) */}
      <p className="text-md font-semibold text-gray-300 flex items-center mt-1 mb-2">
        <FaBuilding className="mr-2 text-sm text-gray-400" />
        {experience.company}
      </p>
      
      {/* Periode: Awalnya Putih/Terang (text-gray-400) */}
      <p className="text-sm text-gray-400 italic flex items-center mb-4">
        <FaCalendarAlt className="mr-2 text-xs" />
        {experience.period}
      </p>

      {/* Daftar Tanggung Jawab: Buat kontras dengan latar belakangnya */}
      {experience.responsibilities && (
        <div className="mt-4 bg-gray-900/50 p-4 rounded-lg border border-gray-700/50 shadow-inner">
          <h4 className="font-medium text-white flex items-center mb-2">
             <FaClipboardList className="mr-2 text-indigo-400" /> Tanggung Jawab Utama:
          </h4>
          <ul className="list-disc list-inside space-y-1 text-gray-300 ml-4 text-sm">
            {experience.responsibilities.map((responsibility, index) => (
              <li key={index} className="hover:text-white transition duration-150">{responsibility}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ExperienceItem;