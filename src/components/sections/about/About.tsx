import React from 'react';
import { skills as fallbackSkills } from '@/data/skills/skills';
import { fetchSkills, fetchStats, fetchPersonalInfo } from '@/services/api';
import { useApiData } from '@/hooks/useApiData';
import type { Skill, Stat } from '@/types/index';
import ScrollReveal from '@/components/common/ScrollReveal/ScrollReveal';
import AnimatedCounter from '@/components/common/AnimatedCounter/AnimatedCounter';
import './About.css';

const About: React.FC = () => {
  const { data: skillsData, loading: skillsLoading } = useApiData<(Skill & { icon: string })[]>(
    fetchSkills,
    fallbackSkills.map(s => ({ ...s, icon: '' }))
  );

  const { data: statsData, loading: statsLoading } = useApiData<Stat[]>(
    fetchStats,
    [
      { number: 50, suffix: '+', label: 'Projects Completed' },
      { number: 5, suffix: '+', label: 'Years Experience' },
      { number: 30, suffix: '+', label: 'Happy Clients' },
      { number: 15, suffix: '+', label: 'Awards Won' },
    ]
  );

  const { data: personalInfo } = useApiData<any>(
    fetchPersonalInfo,
    {
      bio: "I specialize in building exceptional digital experiences that are fast, accessible, and beautiful. With a passion for creating innovative solutions, I transform ideas into reality through clean code and modern design principles."
    }
  );

  // Get skills with icons (fallback if icon is missing)
  const skillsWithIcons = (skillsData || []).map((skill: Skill & { icon?: string }) => ({
    ...skill,
    icon: skill.icon || (
      skill.category === 'frontend' ? '💻' :
      skill.category === 'backend' ? '⚙️' :
      skill.category === 'tools' ? '🛠️' : '📦'
    )
  }));

  const isLoading = skillsLoading || statsLoading;

  return (
    <section id="about" className="about-section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">
          Passionate developer crafting digital experiences
        </p>

        <div className="about-content">
          <ScrollReveal direction="right" delay={0.1}>
            <div className="about-text">
              <div className="about-card">
              <h3 className="about-heading">
                <span className="gradient-text">Hello! I'm a Full Stack Developer</span>
              </h3>
              <div className="about-description">
                {personalInfo?.bio ? (
                  personalInfo.bio.split('\n\n').map((paragraph: string, idx: number) => (
                    <p key={idx} className="about-description-para">{paragraph}</p>
                  ))
                ) : (
                  <p>Loading bio...</p>
                )}
              </div>

              <div className="about-highlights">
                <div className="highlight-item">
                  <span className="highlight-icon">🎯</span>
                  <div>
                    <h4>Mission</h4>
                    <p>To create impactful digital solutions that make a difference</p>
                  </div>
                </div>
                <div className="highlight-item">
                  <span className="highlight-icon">💡</span>
                  <div>
                    <h4>Vision</h4>
                    <p>Building the future of web experiences, one project at a time</p>
                  </div>
                </div>
              </div>
            </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="left" delay={0.2}>
            <div className="about-skills">
            <div className="about-card">
              <h3 className="skills-heading">Technical Skills</h3>
              <div className="skills-list">
                {skillsLoading ? (
                  <div className="loading-skills">Loading skills...</div>
                ) : (
                  skillsWithIcons.map((skill: Skill & { icon: string }) => (
                    <div key={skill.name} className="skill-item">
                      <div className="skill-header">
                        <span className="skill-icon">{skill.icon}</span>
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-percentage">{skill.level}%</span>
                      </div>
                      <div className="skill-bar">
                        <div
                          className="skill-progress"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
            </div>
          </ScrollReveal>
        </div>

        <div className="about-stats">
          {statsLoading ? (
            <div className="loading-stats">Loading stats...</div>
          ) : (
            (statsData || []).map((stat, index) => (
              <ScrollReveal key={index} direction="up" delay={index * 0.1}>
                <div className="stat-card">
                  <div className="stat-number">
                    <AnimatedCounter
                      end={stat.number}
                      suffix={stat.suffix}
                      duration={2000}
                    />
                  </div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              </ScrollReveal>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default About;
