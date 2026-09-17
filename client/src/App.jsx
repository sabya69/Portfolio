import React, { useState, useEffect } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Skills from './components/Skills.jsx';
import Experience from './components/Experience.jsx';
import Projects from './components/Projects.jsx';
import ResumeSection from './components/ResumeSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import Footer from './components/Footer.jsx';
import TerminalDrawer from './components/TerminalDrawer.jsx';

export default function App() {
  const [profile, setProfile] = useState(null);
  const [skillCategories, setSkillCategories] = useState([]);
  const [education, setEducation] = useState([]);
  const [experience, setExperience] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  const fetchPortfolioData = async () => {
    try {
      setLoading(true);
      const [profRes, skillRes, eduRes, expRes, projRes] = await Promise.all([
        fetch('/api/profile'),
        fetch('/api/skills'),
        fetch('/api/education'),
        fetch('/api/experience'),
        fetch('/api/projects')
      ]);

      const profData = await profRes.json();
      const skillData = await skillRes.json();
      const eduData = await eduRes.json();
      const expData = await expRes.json();
      const projData = await projRes.json();

      if (profData.status === 'success') setProfile(profData.data);
      if (skillData.status === 'success') setSkillCategories(skillData.data);
      if (eduData.status === 'success') setEducation(eduData.data);
      if (expData.status === 'success') setExperience(expData.data);
      if (projData.status === 'success') setProjects(projData.data);
    } catch (err) {
      console.error('Error loading portfolio data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPortfolioData();
  }, []);

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'var(--bg-gradient)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'var(--font-sans)',
        color: 'var(--primary)',
        fontWeight: '700'
      }}>
        <div className="pulse-status" style={{ width: '18px', height: '18px', marginBottom: '16px' }}></div>
        <div>Loading Sabyasachi Portfolio...</div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* Header Navigation */}
      <Header onOpenTerminal={() => setIsTerminalOpen(true)} />

      {/* Main Content */}
      <main style={{ flex: 1 }}>
        <Hero profile={profile} onOpenTerminal={() => setIsTerminalOpen(true)} />
        <Skills skillCategories={skillCategories} />
        <Experience experience={experience} />
        <Projects projects={projects} />
        <ResumeSection
          profile={profile}
          education={education}
          experience={experience}
          skillCategories={skillCategories}
        />
        <ContactSection profile={profile} />
      </main>

      {/* Footer */}
      <Footer profile={profile} />

      {/* Developer Terminal Drawer */}
      <TerminalDrawer
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
        profile={profile}
        projects={projects}
        skillCategories={skillCategories}
        experience={experience}
        education={education}
      />

    </div>
  );
}
