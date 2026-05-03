import { Experience } from '@/types/index';

export const experience: Experience[] = [
  {
    id: '1',
    company: 'Tech Company',
    position: 'Senior Frontend Developer',
    startDate: '2022-01',
    endDate: 'Present',
    description: [
      'Led development of user-facing features using React and TypeScript',
      'Improved application performance by 40%',
      'Mentored junior developers and conducted code reviews'
    ],
    technologies: ['React', 'TypeScript', 'Redux', 'Jest']
  },
  {
    id: '2',
    company: 'Startup Inc',
    position: 'Full Stack Developer',
    startDate: '2020-06',
    endDate: '2021-12',
    description: [
      'Built RESTful APIs using Node.js and Express',
      'Developed responsive web applications',
      'Implemented CI/CD pipelines'
    ],
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Docker']
  }
];