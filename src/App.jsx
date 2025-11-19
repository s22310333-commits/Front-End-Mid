// src/App.jsx
import { useState, useEffect } from 'react';
import Header from './components/Header.jsx'; 
import Experience from './components/Experience.jsx'; 
import Projects from './components/Projects.jsx'; 
import Skills from './components/Skills.jsx'; 
import Footer from './components/Footer.jsx'; 

function App() {
  const [profile, setProfile] = useState(null);
  const [experience, setExperience] = useState([]);
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_URL = 'http://localhost:3000';

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [profileRes, expRes, projRes, skillsRes] = await Promise.all([
          fetch(`${API_URL}/profile`),
          fetch(`${API_URL}/experience`),
          fetch(`${API_URL}/projects`),
          fetch(`${API_URL}/skills`),
        ]);

        setProfile(await profileRes.json());
        setExperience(await expRes.json());
        setProjects(await projRes.json());
        setSkills(await skillsRes.json());
        
      } catch (error) {
        console.error("Gagal mengambil data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-grey-50 text-gray-700">
        Memuat data...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-grey-50 py-10 font-sans">
      <main className="container mx-auto max-w-4xl p-8 bg-white shadow-2xl rounded-xl">
        
        <Header profile={profile} />
        
        <hr className="my-10 border-blue-100 border-2" /> 
        
        <Experience experiences={experience} />
        
        <hr className="my-10 border-blue-100 border-2" />
        
        <Projects projects={projects} />

        <hr className="my-10 border-blue-100 border-2" />
        
        <Skills skills={skills} />
        
      </main>
      <Footer />
    </div>
  );
}

export default App;