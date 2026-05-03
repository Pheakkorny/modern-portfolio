import React from 'react';
import { experience as fallbackExperience } from '@/data/experience/experience';
import { fetchExperience } from '@/services/api';
import { useApiData } from '@/hooks/useApiData';
import type { Experience as ExperienceType } from '@/types/index';
import './Experience.css';

const Experience: React.FC = () => {
  const { data: experience, loading, error } = useApiData<ExperienceType[]>(
    fetchExperience,
    fallbackExperience
  );

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    if (dateStr === 'Present') return 'Present';
    try {
      const [year, month] = dateStr.split('-');
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const monthIdx = parseInt(month) - 1;
      return `${months[monthIdx] || 'Jan'} ${year}`;
    } catch (e) {
      return dateStr;
    }
  };

  if (loading) {
    return (
      <section id="experience" className="experience-section">
        <div className="container">
          <h2 className="section-title">Work Experience</h2>
          <div className="loading-container">Loading experience...</div>
        </div>
      </section>
    );
  }

  return (
    <section id="experience" className="experience-section">
      <div className="container">
        <h2 className="section-title">Work Experience</h2>
        <p className="section-subtitle">
          My professional journey and accomplishments
        </p>

        <div className="experience-timeline">
          {experience && experience.length > 0 ? (
            experience.map((exp: ExperienceType, index: number) => (
              <div key={exp.id} className="experience-item" style={{ animationDelay: `${index * 0.2}s` }}>
                <div className="experience-marker">
                  <div className="marker-dot"></div>
                  <div className="marker-line"></div>
                </div>

                <div className="experience-card">
                  <div className="experience-header">
                    <div className="experience-title-group">
                      <h3 className="experience-position">{exp.position}</h3>
                      <h4 className="experience-company">{exp.company}</h4>
                    </div>
                    <div className="experience-date">
                      {formatDate(exp.startDate)} - {formatDate(exp.endDate)}
                    </div>
                  </div>

                  <ul className="experience-description">
                    {exp.description.map((item: string, idx: number) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>

                  <div className="experience-technologies">
                    {exp.technologies.map((tech: string, idx: number) => (
                      <span key={idx} className="tech-badge">{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="no-data">No experience data available.</p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Experience;
