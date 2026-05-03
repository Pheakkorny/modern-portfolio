import React, { useState, useEffect } from 'react';
import TypewriterEffect from '@/components/common/TypewriterEffect/TypewriterEffect';
import { fetchPersonalInfo } from '@/services/api';
import { useApiData } from '@/hooks/useApiData';
import './Hero.css';

const Hero: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);

  const { data: personalInfo, loading } = useApiData<any>(
    fetchPersonalInfo,
    {
      name: 'Born Pheakkorny',
      title: 'Frontend Developer & Designer',
      bio: 'I craft exceptional digital experiences that blend creativity with functionality. Passionate about building products that make a difference.'
    }
  );

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const parallaxOffset = scrollY * 0.3;
  const isScrolled = scrollY > 50;

  // Split title by comma if it's multiple, or use as single string
  const typewriterTexts = personalInfo?.title 
    ? personalInfo.title.includes(',') 
      ? personalInfo.title.split(',').map((t: string) => t.trim())
      : [personalInfo.title, 'React & TypeScript Expert', 'UI/UX Enthusiast', 'Creative Problem Solver']
    : ['Frontend Developer & Designer', 'React & TypeScript Expert', 'UI/UX Enthusiast', 'Creative Problem Solver'];

  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-text" style={{ transform: `translateY(${parallaxOffset}px)` }}>
            <span className="hero-greeting">Hi, I'm</span>
            <h1 className="hero-title">
              <span className="gradient-text">{personalInfo?.name || 'Born Pheakkorny'}</span>
            </h1>
            <h2 className="hero-subtitle">
              <TypewriterEffect
                texts={typewriterTexts}
                typingSpeed={80}
                deletingSpeed={50}
                pauseDuration={2000}
              />
            </h2>
            <p className="hero-description">
              {personalInfo?.bio || 'I craft exceptional digital experiences that blend creativity with functionality. Passionate about building products that make a difference.'}
            </p>
            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">
                <span>View My Work</span>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M7 10L12 15L17 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </a>
              <a href="#contact" className="btn btn-secondary">
                <span>Get In Touch</span>
              </a>
            </div>
          </div>
          <div className="hero-visual" style={{ transform: `translateY(${-parallaxOffset * 0.3}px)` }}>
            <div className="hero-image-container">
              <div className="gradient-circle circle-1" style={{ transform: `translate(${scrollY * 0.1}px, ${scrollY * 0.1}px)` }}></div>
              <div className="gradient-circle circle-2" style={{ transform: `translate(${-scrollY * 0.15}px, ${scrollY * 0.15}px)` }}></div>
              <div className="gradient-circle circle-3" style={{ transform: `translate(${scrollY * 0.05}px, ${-scrollY * 0.1}px)` }}></div>
              <div className="hero-placeholder">
                {personalInfo?.avatarUrl ? (
                  <img src={personalInfo.avatarUrl.startsWith('http') ? personalInfo.avatarUrl : `http://localhost:3000${personalInfo.avatarUrl}`} alt={personalInfo.name} className="hero-avatar" />
                ) : (
                  <svg width="200" height="200" viewBox="0 0 200 200" fill="none">
                    <circle cx="100" cy="100" r="80" stroke="var(--primary-color)" strokeWidth="4" strokeDasharray="10 5"/>
                    <circle cx="100" cy="75" r="30" fill="var(--primary-color)" opacity="0.2"/>
                    <path d="M60 140 Q100 110 140 140" stroke="var(--primary-color)" strokeWidth="4" strokeLinecap="round"/>
                  </svg>
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="hero-scroll" style={{
          opacity: isScrolled ? 0 : 1,
          transform: isScrolled ? 'translateY(20px)' : 'translateY(0)',
          visibility: isScrolled ? 'hidden' : 'visible',
          transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
        }}>
          <span>Scroll Down</span>
          <div className="scroll-indicator">
            <div className="scroll-dot"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
