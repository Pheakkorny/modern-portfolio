/**
 * API Service Layer
 * Handles all API requests for dynamic content
 */

import type { Skill, Experience, Project, Stat } from '@/types/index';

const API_BASE_URL = process.env.API_BASE_URL || 'https://api.yourportfolio.com';

// Generic API request handler
async function apiRequest<T>(endpoint: string): Promise<T> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`API request failed for ${endpoint}:`, error);
    throw error;
  }
}

// Skills API
export async function fetchSkills(): Promise<(Skill & { icon: string })[]> {
  return apiRequest<(Skill & { icon: string })[]>('/api/skills');
}

// Experience API
export async function fetchExperience(): Promise<Experience[]> {
  return apiRequest<Experience[]>('/api/experience');
}

// Projects API
export async function fetchProjects(): Promise<Project[]> {
  return apiRequest<Project[]>('/api/projects');
}

// Contact Info API
export async function fetchContactInfo(): Promise<any> {
  return apiRequest<any>('/api/contact');
}

// Personal Info API (for Hero and About sections)
export async function fetchPersonalInfo(): Promise<any> {
  return apiRequest<any>('/api/personal');
}

// Stats API (for About section statistics)
export async function fetchStats(): Promise<Stat[]> {
  return apiRequest<Stat[]>('/api/stats');
}

// Social Links API
export async function fetchSocialLinks(): Promise<any> {
  return apiRequest<any>('/api/social');
}

// Contact Form Submission
export async function submitContactForm(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  try {
    const response = await fetch(`${API_BASE_URL}/api/contact/submit`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Contact form submission failed:', error);
    throw error;
  }
}
