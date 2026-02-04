
import { User, HackerspaceProject } from '../types';

/**
 * AWS PRIVATE CLOUD CONFIGURATION
 * These endpoints interface with AWS Lambda functions via API Gateway.
 */
const AWS_API_ENDPOINT = 'https://api-execute.us-east-1.amazonaws.com/prod/v1';

const getHeaders = () => ({
  'Content-Type': 'application/json',
  'X-Amz-Target': 'CipherNexus_v1',
  'Authorization': `Bearer ${localStorage.getItem('nexus_token') || ''}`
});

export const serverService = {
  login: async (username: string, password: string): Promise<User | null> => {
    try {
      const response = await fetch(`${AWS_API_ENDPOINT}/auth/login`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ username, password })
      });
      if (!response.ok) throw new Error('AWS_AUTH_FAILED');
      const data = await response.json();
      localStorage.setItem('nexus_token', data.token);
      return data.user;
    } catch (error) {
      console.error('AWS Auth Error:', error);
      return null;
    }
  },

  signup: async (username: string, email: string): Promise<User> => {
    const response = await fetch(`${AWS_API_ENDPOINT}/auth/register`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ username, email })
    });
    if (!response.ok) throw new Error('AWS_REGISTRATION_FAILED');
    const data = await response.json();
    localStorage.setItem('nexus_token', data.token);
    return data.user;
  },

  syncProjects: async (userId: string, projects: HackerspaceProject[]) => {
    localStorage.setItem(`projects_${userId}`, JSON.stringify(projects));
    try {
      await fetch(`${AWS_API_ENDPOINT}/projects/sync`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ userId, projects })
      });
    } catch (e) {
      console.warn('AWS sync pending. Local cache active.');
    }
  },

  fetchProjects: async (userId: string): Promise<HackerspaceProject[]> => {
    try {
      const response = await fetch(`${AWS_API_ENDPOINT}/projects/${userId}`, {
        headers: getHeaders()
      });
      if (response.ok) return await response.json();
    } catch (e) {
      console.warn('AWS Cloud unreachable. Loading local mirror.');
    }
    return JSON.parse(localStorage.getItem(`projects_${userId}`) || '[]');
  }
};
