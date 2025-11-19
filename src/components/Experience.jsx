// src/components/Experience.jsx (Revisi Header)
import React from 'react';
import ExperienceItem from './ExperienceItem'; 

const Experience = ({ experiences }) => {
  return (
    <section>
      <h2 className="text-3xl font-bold mb-8 text-indigo-700 dark:text-indigo-400 border-b-2 border-indigo-200 dark:border-indigo-700 pb-2">
        Pengalaman Profesional
      </h2>
      
      {/* Menggunakan layout timeline */}
      <div className="space-y-6">
        {experiences.map((exp) => (
          <ExperienceItem key={exp.id} experience={exp} />
        ))}
      </div>
      
      {experiences.length === 0 && (
        <p className="text-gray-500 dark:text-gray-400">
          Belum ada data pengalaman yang tersedia.
        </p>
      )}
    </section>
  );
};

export default Experience;