import React, { useState } from 'react';
import { projects as fallbackProjects } from '../../../data/projects/projects';
import { fetchProjects } from '@/services/api';
import { useApiData } from '@/hooks/useApiData';
import { Project } from '../../../types';
import './Projects.css';

const Projects: React.FC = () => {
  const [filter, setFilter] = useState<string>('all');

  const { data: projects, loading } = useApiData<Project[]>(
    fetchProjects,
    fallbackProjects
  );

  const filteredProjects = filter === 'all'
    ? (projects || [])
    : (projects || []).filter(p => p.category === filter);

  const categories = ['all', 'web', 'mobile', 'design'];

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-subtitle">
          Here are some of my recent works showcasing my skills and creativity
        </p>

        <div className="filter-buttons">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-btn ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="loading-projects">Loading projects...</div>
        ) : (
          <div className="projects-grid">
            {filteredProjects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const imageUrl = project.imageUrl 
    ? (project.imageUrl.startsWith('http') || project.imageUrl.startsWith('/') 
      ? (project.imageUrl.startsWith('/') && !project.imageUrl.startsWith('//') ? `http://localhost:3000${project.imageUrl}` : project.imageUrl)
      : project.imageUrl)
    : null;

  return (
    <div className="project-card">
      <div className="project-image">
        {imageUrl ? (
          <img src={imageUrl} alt={project.title} className="project-img" />
        ) : (
          <div className="project-image-placeholder">
            <svg width="100" height="100" viewBox="0 0 100 100" fill="none">
              <rect width="100" height="100" fill="var(--bg-tertiary)" rx="10"/>
              <circle cx="50" cy="40" r="20" stroke="var(--primary-color)" strokeWidth="2" opacity="0.5"/>
              <path d="M30 70 L50 60 L70 70" stroke="var(--primary-color)" strokeWidth="2" strokeLinecap="round" opacity="0.5"/>
            </svg>
          </div>
        )}
        <div className="project-overlay">
          <div className="project-links">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
                aria-label="View GitHub"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                </svg>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
                aria-label="View Live Demo"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                  <polyline points="15 3 21 3 21 9"/>
                  <line x1="10" y1="14" x2="21" y2="3"/>
                </svg>
              </a>
            )}
          </div>
        </div>
      </div>
      <div className="project-content">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <div className="project-technologies">
          {(project.technologies || []).map(tech => (
            <span key={tech} className="tech-tag">{tech}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
