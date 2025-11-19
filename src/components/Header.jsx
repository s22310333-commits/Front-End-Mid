// src/components/Header.jsx
import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'; // Tambah FaMapMarkerAlt
import Profile from '../assets/Foto.jpg';

const Header = ({ profile }) => {
  if (!profile) return null;

  return (
    <header className="grid grid-cols-1 sm:grid-cols-4 gap-6 items-center border-b pb-8 border-gray-200 dark:border-gray-700">
      
      {/* Avatar */}
      <div className="col-span-1 flex justify-center sm:justify-start">
          <img
              src={Profile}
              alt="Foto Profil"
              className="w-32 h-32 rounded-full object-cover shadow-xl ring-4 ring-indigo-500 ring-offset-4 ring-offset-white dark:ring-offset-gray-900 
                         transition duration-500 ease-in-out hover:ring-8 hover:shadow-2xl hover:scale-105"
          />
      </div>

      {/* Info Teks */}
      <div className="col-span-3 text-center sm:text-left">
          {/* Ubah font size dan warna untuk penekanan */}
          <h1 className="text-4xl sm:text-5xl font-extrabold text-black dark:text-black leading-tight">
              {profile.name}
          </h1>
          <p className="text-xl font-semibold mt-1 text-black dark:text-black uppercase tracking-widest">
              {profile.title}
          </p>
          
          {/* Tambahkan Lokasi */}
          {profile.location && (
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 flex items-center justify-center sm:justify-start">
              <FaMapMarkerAlt className="mr-2 text-indigo-400" />
              {profile.location}
            </p>
          )}

          <p className="mt-4 text-black dark:text-black max-w-2xl text-base">
              {profile.bio}
          </p>

          {/* Link Sosial Media */}
          <div className="flex justify-center sm:justify-start space-x-4 mt-5">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" title="GitHub" className="text-gray-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition duration-300 transform hover:scale-110">
                  <FaGithub size={30} /> 
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" title="LinkedIn" className="text-gray-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition duration-300 transform hover:scale-110">
                  <FaLinkedin size={30} />
              </a>
              <a href={`mailto:${profile.email}`} title="Email" className="text-gray-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition duration-300 transform hover:scale-110">
                  <FaEnvelope size={30} />
              </a>
          </div>
      </div>
    </header>
  );
};

export default Header;