// src/components/Skills.jsx
import React from 'react';
import { FaCheckCircle } from 'react-icons/fa';

const Skills = ({ skills }) => {
  return (
    <section>
      <h2 className="text-3xl font-bold mb-6 text-indigo-700 dark:text-indigo-400 uppercase tracking-wider border-b-2 border-indigo-200 dark:border-indigo-700 pb-2">
        Keahlian Teknis
      </h2>
      <div className="flex flex-wrap gap-4">
        {skills.map((skill) => (
          <span 
            key={skill.id} 
            className="inline-flex items-center px-4 py-2 text-sm font-medium 
                       bg-indigo-50 dark:bg-gray-700 text-indigo-700 dark:text-indigo-300 rounded-full border border-indigo-200 dark:border-indigo-500
                       shadow-sm transition duration-200 transform hover:scale-105 hover:bg-indigo-100 dark:hover:bg-gray-600"
          >
            <FaCheckCircle className="mr-2 text-indigo-500 dark:text-indigo-400" />
            {skill.name}
          </span>
        ))}
      </div>
    </section>
  );
};

export default Skills;