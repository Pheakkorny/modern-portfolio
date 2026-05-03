import { Project } from '../../types';

export const projects: Project[] = [
  {
    id: '1',
    title: 'E-Commerce Platform',
    description: 'A full-stack e-commerce platform with payment integration',
    imageUrl: '/assets/images/project1.jpg',
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    githubUrl: 'https://github.com/yourusername/project1',
    liveUrl: 'https://project1.com',
    category: 'web'
  },
  {
    id: '2',
    title: 'Task Management App',
    description: 'Real-time collaborative task management application',
    imageUrl: '/assets/images/project2.jpg',
    technologies: ['React', 'TypeScript', 'Firebase', 'Material-UI'],
    githubUrl: 'https://github.com/yourusername/project2',
    liveUrl: 'https://project2.com',
    category: 'web'
  }
];