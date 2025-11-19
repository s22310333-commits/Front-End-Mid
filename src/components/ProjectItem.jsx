// src/components/ProjectItem.jsx (Revisi Warna Tombol)
import React from 'react';
import { FaCode, FaExternalLinkAlt } from 'react-icons/fa'; // Pastikan FaCode dan FaExternalLinkAlt diimpor

const ProjectItem = ({ project }) => {
  return (
    <div 
      className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700
                 transition duration-300 transform hover:-translate-y-1 hover:shadow-2xl" // Mengubah hover:scale[1.02] ke hover:-translate-y-1 untuk efek modern
    >
      <h3 className="text-2xl font-bold mb-2 text-gray-800 dark:text-white">
        {project.title}
      </h3>
      <p className="text-gray-600 dark:text-gray-300 mb-4 border-b pb-4 border-gray-100 dark:border-gray-700">
        {project.description}
      </p>
      
      <div className="flex space-x-4">
        {/* Tombol Repo (Primary) */}
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center px-4 py-2 text-sm font-semibold 
                     text-white bg-indigo-600 rounded-lg transition duration-300 
                     hover:bg-indigo-700 active:bg-indigo-800 focus:outline-none focus:ring-4 focus:ring-indigo-300 shadow-md"
        >
            <FaCode className="mr-2"/> Lihat Repo
        </a>
        
        {/* Tombol Live Demo (Secondary) */}
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center px-4 py-2 text-sm font-semibold 
                     text-indigo-600 dark:text-indigo-400 border border-indigo-600 dark:border-indigo-400 rounded-lg transition duration-300 
                     hover:bg-indigo-50 dark:hover:bg-gray-700 active:bg-indigo-100 focus:outline-none focus:ring-4 focus:ring-indigo-300"
        >
            <FaExternalLinkAlt className="mr-2 text-xs" /> Demo Langsung
        </a>
      </div>
    </div>
  );
};

export default ProjectItem;