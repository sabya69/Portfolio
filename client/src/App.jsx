import React, { useState, useEffect } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Skills from './components/Skills.jsx';
import CoreShelf from './components/CoreShelf.jsx';
import Experience from './components/Experience.jsx';
import IdCards from './components/IdCards.jsx';
import Projects from './components/Projects.jsx';
import GithubSection from './components/GithubSection.jsx';
import ResumeSection from './components/ResumeSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import Footer from './components/Footer.jsx';
import TerminalDrawer from './components/TerminalDrawer.jsx';
import ChatWidget from './components/ChatWidget.jsx';
import Mascot from './components/Mascot.jsx';
import PressConference from './components/PressConference.jsx';

import {
  fallbackProfile,
  fallbackEducation,
  fallbackSkillCategories,
  fallbackExperience,
  fallbackProjects
} from './data/fallbackData.js';

export default function App() {
  const [profile, setProfile] = useState(fallbackProfile);
  const [skillCategories, setSkillCategories] = useState(fallbackSkillCategories);
  const [education, setEducation] = useState(fallbackEducation);
  const [experience, setExperience] = useState(fallbackExperience);
  const [projects, setProjects] = useState(fallbackProjects);

  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  const fetchPortfolioData = async () => {
    try {
      const [profRes, skillRes, eduRes, expRes, projRes] = await Promise.all([
        fetch('/api/profile'),
        fetch('/api/skills'),
        fetch('/api/education'),
        fetch('/api/experience'),
        fetch('/api/projects')
      ]);

      if (profRes.ok) {
        const profData = await profRes.json();
        if (profData.status === 'success' && profData.data) setProfile(profData.data);
      }
      if (skillRes.ok) {
        const skillData = await skillRes.json();
        if (skillData.status === 'success' && skillData.data) setSkillCategories(skillData.data);
      }
      if (eduRes.ok) {
        const eduData = await eduRes.json();
        if (eduData.status === 'success' && eduData.data) setEducation(eduData.data);
      }
      if (expRes.ok) {
        const expData = await expRes.json();
        if (expData.status === 'success' && expData.data) setExperience(expData.data);
      }
      if (projRes.ok) {
        const projData = await projRes.json();
        if (projData.status === 'success' && projData.data && projData.data.length > 0) {
          setProjects(projData.data);
        }
      }
    } catch (err) {
      console.log('Using offline fallback data:', err);
    }
  };

  useEffect(() => {
    fetchPortfolioData();
  }, []);

  // Gentle fade-up reveal for sections as they scroll into view
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll('main section').forEach((el) => {
      if (el.id === 'hero') return;
      el.classList.add('reveal');
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* Header Navigation */}
      <Header onOpenTerminal={() => setIsTerminalOpen(true)} />

      {/* Main Content */}
      <main style={{ flex: 1 }}>
        <Hero profile={profile} onOpenTerminal={() => setIsTerminalOpen(true)} />
        <Skills skillCategories={skillCategories} />
        <CoreShelf />
        <Experience experience={experience} />
        <IdCards profile={profile} />
        <Projects projects={projects} />
        <GithubSection profile={profile} />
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

      {/* Live press conference after the footer */}
      <PressConference />

      {/* Static chat widget */}
      <ChatWidget profile={profile} projects={projects} skillCategories={skillCategories} experience={experience} education={education} />

      {/* Cartoon mascot that follows the cursor */}
      <Mascot />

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
