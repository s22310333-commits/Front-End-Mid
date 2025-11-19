// src/components/Projects.jsx
import React from 'react';
import ProjectItem from './ProjectItem'; 

const Projects = ({ projects }) => {
  return (
    <section>
      <h2 className="text-3xl font-bold mb-6 text-indigo-700 dark:text-indigo-400 border-b-2 border-indigo-200 dark:border-indigo-700 pb-2">
        Proyek
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Loop/map data 'projects' dan render ProjectItem untuk setiap item */}
        {projects.map((project) => (
          <ProjectItem key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
};

export default Projects;